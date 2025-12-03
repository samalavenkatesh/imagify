<div align="center">

<img src="client/public/favicon.svg" alt="Imagify Logo" width="180"/>

# ✨ Imagify - AI Transforming Your Images Magically ✨

> 🎨 Where Creativity Meet Technology

[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=20232A)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=20232A)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0.15-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white&labelColor=20232A)](https://tailwindcss.com/)
[![Express.js](https://img.shields.io/badge/Express-4.18.0-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
 

</div>

# 🖼️ AI Text-to-Image Generator (MERN Stack)

A full-stack **AI-powered text-to-image generator** built using the **MERN stack** (MongoDB, Express.js, React.js, Node.js).  
Users can enter a text prompt and instantly generate AI-created images.

## 🚀 Features

- ✨ **AI image generation** from user-provided text prompts  
- 🖥️ **Responsive React UI** for smooth and interactive experience  
- 🔗 **RESTful APIs** to handle prompt requests and store generated images  
- 🗄️ **MongoDB database** to manage user prompts and image records  
- ⚡ **Express & Node backend** that connects frontend with AI image service  
- 🔐 (Optional) User authentication system for personalized history

## 🧰 Tech Stack

**Frontend:** React.js, Tailwind CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB Atlas  
**AI Engine:** External AI image-generation API  
**Version Control:** Git & GitHub

## 📦 Installation

### 1. Clone the repository
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Install dependencies

#### Backend:
```bash
cd backend
npm install
```

#### Frontend:
```bash
cd frontend
npm install
```

## 🔧 Environment Variables

Create a `.env` file in the **backend** folder:

```env
MONGO_URI=your_mongodb_url
AI_API_KEY=your_api_key
PORT=5000
```

## ▶️ Running the Project

### Start Backend
```bash
cd backend
npm run start
```

### Start Frontend
```bash
cd frontend
npm run dev
```

Your app will run at:  
**Frontend:** http://localhost:5173  
**Backend:** http://localhost:5000  

## 📜 API Routes

### **POST /api/generate**
Generates an image based on text input.

### **GET /api/images**
Fetches previously generated images.

## 📂 Project Structure

```
/backend
  ├── controllers
  ├── routes
  ├── models
  └── server.js

/frontend
  ├── src
  ├── components
  ├── pages
  └── App.jsx
```

## 🤝 Contributing

Pull requests are welcome.

## 📄 License

MIT License
 

