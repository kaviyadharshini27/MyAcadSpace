# MyAcadSpace

### Student Document Management Platform

**Your Academic Documents. One Organized Space.**

MyAcadSpace is a responsive, browser-based workspace designed to help students organize and manage their academic documents in one centralized platform.

It provides a clean and intuitive interface for accessing academic records, certificates, resumes, project documents, and other important student materials.

The platform features a modern dashboard, document categories, expiry tracking, checklist management, analytics, and export tools, with a consistent user-friendly experience across desktop and mobile devices.

> **Project Status:** Frontend Prototype – Under Development

---

## Features

### Dashboard

- Overview of academic document statistics.
- Document, category, storage, and expiry summaries.
- Centralized workspace navigation.

### Document Management

- Multi-file selection.
- Support for PDF, DOC, DOCX, JPG, JPEG, PNG, PPT, PPTX, and ZIP formats.
- Document management interface ready for storage integration.

### Workspace Navigation

- Dashboard
- My Documents
- Categories
- Expiry Tracker
- Document Checklist
- Resume Vault
- Project Vault
- Analytics
- Export Center
- Settings

### User Interface

- Responsive dashboard layout.
- Interactive sidebar navigation.
- Mobile-friendly slide-out menu.
- Light and dark theme support.
- Theme preferences saved using LocalStorage.
- Toast notifications for prototype interactions.

### Search

- Search interface.
- Keyboard shortcut support:
  - `Ctrl + K` – Windows
  - `Cmd + K` – macOS

---

## Technology Stack

| Technology         | Purpose                        |
| ------------------ | ------------------------------ |
| HTML5              | Application structure          |
| CSS3               | Styling and responsive design  |
| Vanilla JavaScript | Interactive functionality      |
| LocalStorage       | Theme preference persistence   |
| Google Fonts       | DM Sans and Manrope typography |

**Development Approach:** Pure frontend development using HTML, CSS, and Vanilla JavaScript without frontend frameworks or backend dependencies.

---

## Color Palette

MyAcadSpace uses a warm and professional color combination.

| Color      | Hex Code  |
| ---------- | --------- |
| Steel Blue | `#527C91` |
| Cream      | `#F5EBD8` |
| Orange     | `#E99445` |
| Warm White | `#FFFDF8` |
| Deep Navy  | `#263746` |
| Soft Grey  | `#D9DED9` |

---

## Project Structure

```text
MyAcadSpace/
│
├── index.html
│
├── css/
│   └── main.css
│
├── js/
│   └── app.js
│
└── README.md
```

---

## Getting Started

Follow these steps to run MyAcadSpace locally.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/MyAcadSpace.git
```

### 2. Navigate to the Project Directory

```bash
cd MyAcadSpace
```

### 3. Run the Application

**Option 1: Direct Browser Access**

Open `index.html` in your preferred modern web browser.

**Option 2: Using Python Local Server**

```bash
python -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000
```

You can also use the Live Server extension in Visual Studio Code.

---

## Current Implementation Status

| Feature              | Status                  |
| -------------------- | ----------------------- |
| Dashboard UI         | Implemented             |
| Sidebar Navigation   | Implemented             |
| Mobile Navigation    | Implemented             |
| Light Theme          | Implemented             |
| Dark Theme           | Implemented             |
| Theme Persistence    | Implemented             |
| File Picker          | Implemented             |
| Toast Notifications  | Implemented             |
| Search Functionality | UI / Shortcut Prototype |
| Document Storage     | Planned                 |
| Document Preview     | Planned                 |
| Category Management  | Planned                 |
| Expiry Tracker       | Planned                 |
| Document Checklist   | Planned                 |
| Resume Vault         | Planned                 |
| Project Vault        | Planned                 |
| Analytics            | Planned                 |
| Export Center        | Planned                 |
| Backup and Restore   | Planned                 |

---

## Browser Storage

Currently, MyAcadSpace uses browser LocalStorage to save the selected theme preference.

The theme is stored using the following key:

```javascript
myacadspace-theme
```

Document uploads are not yet persisted. Selecting files currently triggers a prototype notification.

IndexedDB integration is planned for storing documents and metadata in future development phases.

---

## Project Objectives

1. Provide students with a centralized academic document workspace.
2. Simplify academic document organization and retrieval.
3. Improve document accessibility through an intuitive interface.
4. Reduce the difficulty of managing certificates and placement materials.
5. Demonstrate practical frontend development using core web technologies.

---

## Future Enhancements

- OCR-based document recognition.
- Intelligent document classification.
- Optional cloud backup.
- Cross-device document synchronization.
- Advanced academic document analytics.

---

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Test the application across desktop and mobile layouts.
5. Submit a pull request.

---

## Author

**Kavya Darshini A**

Computer Science and Engineering

---

### MyAcadSpace

*Your Academic Documents. One Organized Space.*
