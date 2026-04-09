# SurveyJS Form Manager

A React-based web application for creating, managing, and filling out surveys using SurveyJS.

## Features

- **Form Creator**: Build custom surveys with a drag-and-drop interface
- **Form Viewer**: Fill out and submit surveys based on URL routes
- **Form Management**: View, edit, and delete created forms
- **Local Storage**: Forms are persisted in browser local storage
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── App.jsx                 # Main app with routing configuration
├── App.css                 # Application styles
├── pages/
│   ├── Home.jsx           # Home page with form list
│   ├── FormCreator.jsx    # Form creation interface
│   ├── FormViewer.jsx     # Form filling interface
│   └── FormEditor.jsx     # Form editing interface
├── utils/
│   └── formStorage.js     # LocalStorage management
└── index.jsx              # React entry point
```

## Usage

### Creating a Form

1. Click **"Create New Form"** on the home page
2. Use the form builder to design your survey
3. Add questions, set question types, and configure options
4. Enter a form name and click **"Save Form"**

### Filling Out a Form

1. On the home page, find your form in the list
2. Click **"Fill Form"** to open the survey
3. Answer all questions
4. Click **"Complete"** to submit

### Editing a Form

1. On the home page, find your form
2. Click **"Edit"** to modify the survey structure
3. Make your changes and click **"Save Changes"**

### Deleting a Form

1. On the home page, find your form
2. Click **"Delete"** and confirm

## Form Data Storage

All forms are stored in the browser's localStorage. This means:
- Forms persist across browser sessions
- Forms are only stored on the local device
- Clearing browser data will delete all forms

## Routes

- `/` - Home page with form list
- `/create` - Form creator
- `/form/:formName` - Form viewer
- `/edit/:formName` - Form editor

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool
- **React Router** - Client-side routing
- **SurveyJS** - Form creation and management library

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Browser Support

Works on all modern browsers that support ES6 and localStorage.

## Notes

- Forms are stored locally in browser storage (max ~10MB per domain)
- For production use, consider integrating a backend database
- SurveyJS Creator provides a professional form building experience
