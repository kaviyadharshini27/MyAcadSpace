(function () {
  'use strict';

  const navButtons = Array.from(document.querySelectorAll('[data-view]'));
  const pageContent = document.getElementById('page-content');
  const dashboardMarkup = pageContent.innerHTML;
  const breadcrumbCurrent = document.getElementById('breadcrumb-current');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('mobile-scrim');
  const menuToggle = document.getElementById('menu-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const filePicker = document.getElementById('file-picker');
  const toast = document.getElementById('toast');
  let toastTimer;

  const sections = {
    dashboard: { title: 'Dashboard', icon: '#i-grid', description: 'Your academic overview, recent documents, storage, and checklist progress will live here.' },
    documents: { title: 'My Documents', icon: '#i-folder', description: 'Your document vault is ready for files, search, previews, and organization.' },
    categories: { title: 'Categories', icon: '#i-tag', description: 'Keep academic records, certificates, resumes, projects, and personal files sorted.' },
    expiry: { title: 'Expiry Tracker', icon: '#i-clock', description: 'Add certificate expiry dates to keep important renewals on your radar.' },
    checklist: { title: 'Document Checklist', icon: '#i-checklist', description: 'Track the academic documents you have collected and the ones still to find.' },
    resume: { title: 'Resume Vault', icon: '#i-award', description: 'Keep resume versions together and choose the one you want to lead with.' },
    projects: { title: 'Project Vault', icon: '#i-briefcase', description: 'Organize reports, presentations, and project files by academic year.' },
    analytics: { title: 'Analytics', icon: '#i-chart', description: 'See how your files and browser storage are distributed across your space.' },
    export: { title: 'Export Center', icon: '#i-export', description: 'Your document inventory and portable backup options will be available here.' },
    settings: { title: 'Settings', icon: '#i-settings', description: 'Manage your preferences and learn how local browser storage works.' }
  };

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3300);
  }

  function closeMobileNavigation() {
    sidebar.classList.remove('is-open');
    scrim.classList.remove('is-visible');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('nav-open');
  }

  function showSection(view) {
    const section = sections[view];
    if (!section) return;

    navButtons.forEach(function (button) {
      button.classList.toggle('is-active', button.dataset.view === view && button.classList.contains('nav-item'));
      if (button.classList.contains('nav-item')) {
        if (button.dataset.view === view) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
      }
    });
    breadcrumbCurrent.textContent = section.title;
    closeMobileNavigation();

    if (view === 'dashboard') {
      window.history.replaceState(null, '', '#dashboard');
      pageContent.innerHTML = dashboardMarkup;
      return;
    }

    window.history.replaceState(null, '', '#' + view);
    pageContent.innerHTML = '';
    const heading = document.createElement('section');
    heading.className = 'welcome-row';
    heading.innerHTML = '<div><p class="eyebrow">YOUR ACADEMIC HOME</p><h1>' + section.title + '<span class="title-period">.</span></h1><p class="welcome-subtitle">Your academic documents. One organized space.</p></div>';
    const placeholder = document.createElement('section');
    placeholder.className = 'section-placeholder';
    placeholder.innerHTML = '<div class="section-placeholder-inner"><span class="section-placeholder-mark"><svg class="icon" aria-hidden="true"><use href="' + section.icon + '"></use></svg></span><h2>' + section.title + '</h2><p>' + section.description + '</p><button class="button button-secondary" type="button" data-return-dashboard><svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg><span>Back to dashboard</span></button></div>';
    pageContent.append(heading, placeholder);
    placeholder.querySelector('[data-return-dashboard]').addEventListener('click', function () {
      showSection('dashboard');
    });
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === 'dark';
    themeIcon.setAttribute('href', dark ? '#i-sun' : '#i-moon');
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeToggle.setAttribute('title', dark ? 'Switch to light theme' : 'Switch to dark theme');
    try {
      window.localStorage.setItem('myacadspace-theme', theme);
    } catch (error) {
      showToast('Theme changed for this session. Browser preferences are unavailable.');
    }
  }

  navButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      showSection(button.dataset.view);
    });
  });

  themeToggle.addEventListener('click', function () {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  menuToggle.addEventListener('click', function () {
    const isOpen = sidebar.classList.toggle('is-open');
    scrim.classList.toggle('is-visible', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('nav-open', isOpen);
  });

  scrim.addEventListener('click', closeMobileNavigation);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMobileNavigation();
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      document.getElementById('quick-search').focus();
    }
  });

  document.addEventListener('click', function (event) {
    if (event.target.closest('#upload-button, #empty-upload-button')) filePicker.click();
  });
  filePicker.addEventListener('change', function () {
    if (!filePicker.files || filePicker.files.length === 0) return;
    const count = filePicker.files.length;
    showToast(count + ' file' + (count === 1 ? '' : 's') + ' selected. Document storage will be available in the next phase.');
    filePicker.value = '';
  });

  document.getElementById('quick-search').addEventListener('input', function (event) {
    if (event.target.value.trim()) showToast('Search will become available when your document vault is enabled.');
  });

  try {
    const savedTheme = window.localStorage.getItem('myacadspace-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') setTheme(savedTheme);
  } catch (error) {
    document.documentElement.dataset.theme = 'light';
  }

  const currentView = window.location.hash.slice(1);
  if (currentView && sections[currentView] && currentView !== 'dashboard') showSection(currentView);
}());