# 🗒️ Note Keeper App

A full-featured **Note-Taking Application** built with **React.js**, allowing users to create, edit, delete, and manage notes with basic formatting. The app uses **JWT-based authentication**, stores user-specific notes via **MockAPI**, and is deployed on **Vercel/Netlify**.

---

## 📌 Features

### Authentication
- Login and Logout using JWT
- Secure user-specific note access
- Unauthorized users are redirected to Login

### Notes
- Add new notes with **title** and **content**
- Edit and delete existing notes
- Search notes by title or content
- Formatting options: **Bold**, *Italic*, 

Underline

- Display “No notes found” message with image if list is empty

### Data Management
- CRUD operations performed via **MockAPI**
- User-specific notes stored using JWT token

### UI & UX
- Clean and responsive design
- Loading indicator while fetching data
- Error handling for failed API requests

---

## 📂 Folder Structure

notes-app/
│
├── public/
│ ├── index.html
│ └── favicon.ico
│
├── src/
│ ├── assets/
│ │ └── images/ # Static images like "no-notes.png"
│ │
│ ├── components/
│ │ ├── Navbar/
│ │ ├── Login/
│ │ ├── Home/
│ │ ├── Notes/
│ │ ├── NoteInput/
│ │ ├── NoteList/
│ │ ├── NoteItem/
│ │ |── NotFound/
| | └── ProtectedRoute/
| | 
│ │ 
│ │
│ ├── App.js
│ ├── index.js
│ └── index.css
│
├── package.json
├── README.md
└── .gitignore


---

## 🛠️ Tech Stack

--React.js
--React Router
--MockAPI
--Fetch API
--localStorage
--React Spinners (Loader)

---

🔑 Valid Login Credentials

Username: rahul
Password: rahul@2021

---

## ⚙️ Installation & Setup

1️⃣ Clone the repository

git clone <your-repository-link>

2️⃣ Navigate to project folder

cd my-project

3️⃣ Install dependencies

npm install

4️⃣ Start the development server

npm start

The app will run on:  
👉 http://localhost:3000

---

## 🎯 Learning Outcome

- Understanding React state management
- Handling UI interactions
- Working with conditional styling
- Creating reusable components

---

## 📌 Future Improvements

- Add React Context API for global state management
- Replace MockAPI with custom backend (Node.js + Express)
- Add note categories/tags
- Add font size selector
- Add dark mode



