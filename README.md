# 🚀 EvalDesk - Event Evaluation Management Platform

EvalDesk is a full-stack web application that simplifies event judging by replacing manual paper-based evaluation with a fast, digital scoring system.

---

## 📌 Features

- 🔐 User Authentication (Login/Register)
- 📊 Create and manage events
- 👥 Add participants
- ⭐ Judges can assign scores
- 🏆 Automatic leaderboard generation
- ⚡ Real-time score updates

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Authentication
- JWT (JSON Web Token)

---

## 📁 Project Structure
evaldesk/
├── backend/
├── frontend/
└── README.md


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
https://github.com/deekshithamgithub/eval_desk

2️⃣ Setup Backend

cd backend
npm install

Create .env file and add:

MONGO_URI=your_mongodb_connection_string

Run backend:

node server.js

3️⃣ Setup Frontend

cd frontend
npm install
npm start

🌐 Deployment
Backend: Render
Frontend: Netlify
🎯 Future Enhancements
👨‍⚖️ Role-based login (Admin/Judge)
📄 Export results as PDF
📊 Data visualization (charts)
🔔 Notifications system
