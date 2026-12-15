# React Final Exam – Student Information Web Application

A basic web application built with **React JS** (Vite) for the
*CpE Competency Skills Appraisal 1 – Final Examination (Test 2)*.

## Features

- **Add** student information (Name, Student ID, Course)
- **Display** all student records
- **Delete** a single student record
- **Clear All** records (with a confirmation prompt)
- Form validation: no empty fields and no duplicate Student IDs

## React concepts used

| Concept | Where |
| --- | --- |
| Components | `Header`, `StudentForm`, `StudentList`, `StudentItem` |
| JSX | All component files |
| `useState` | `App.jsx` (student list) and `StudentForm.jsx` (form fields) |
| Props | `students`, `onAdd`, `onDelete`, `onClearAll`, `total` |
| Event handling | `onChange`, `onSubmit`, `onClick` |
| CSS styling | `src/App.css` |

## Project structure

```
react-final-exam/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    └── components/
        ├── Header.jsx
        ├── StudentForm.jsx
        ├── StudentList.jsx
        └── StudentItem.jsx
```

## How to run

1. Install [Node.js](https://nodejs.org/) (version 18 or newer)
2. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/react-final-exam.git
   cd react-final-exam
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the app:
   ```bash
   npm run dev
   ```
5. Open the link shown in the terminal (usually <http://localhost:5173>)

## Author
Name: _Your Name_ · Section: _Your Section_
