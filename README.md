# 🍳 Food Recipe Manager

A full-stack web application to manage, share, and explore recipes. Built with Node.js, Express, MongoDB, and EJS.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![MongoDB](https://img.shields.io/badge/database-MongoDB-green.svg)

---

## ✨ Features

- 🔐 **User Authentication** - Secure signup, login, and logout with Passport.js
- 📊 **Personal Dashboard** - Manage all your recipes in one place
- ➕ **CRUD Operations** - Create, read, update, and delete recipes
- 🌍 **Public Recipe Feed** - Discover recipes shared by the community
- 🖼️ **Rich Recipe Details** - Ingredients, instructions, categories, cooking time, and images
- 💬 **Flash Messages** - User-friendly success and error notifications

---

## 🛠️ Technologies

| Category | Technologies |
|----------|-------------|
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Authentication** | Passport.js (Local Strategy) |
| **Template Engine** | EJS |
| **Session Management** | express-session, connect-flash |
| **Styling** | CSS |

---

## 📁 Project Structure

```
recipe-manager/
├── config/
│   ├── database.js          # MongoDB connection
│   └── passport.js           # Passport configuration
├── controllers/
│   ├── auth.js               # Authentication logic
│   └── recipe.js             # Recipe CRUD operations
├── middleware/
│   └── auth.js               # Auth middleware
├── models/
│   ├── Recipe.js             # Recipe schema
│   └── User.js               # User schema
├── public/
│   ├── css/                  # Stylesheets
│   └── images/               # Recipe images
├── routes/
│   ├── mainRoutes.js         # Home, login, signup routes
│   └── recipeRoutes.js       # Recipe CRUD routes
├── views/
│   ├── login.ejs
│   ├── signup.ejs
│   ├── dashboard.ejs
│   ├── add.ejs
│   ├── edit.ejs
│   └── view.ejs
├── .env                      # Environment variables
├── package.json
└── server.js                 # Entry point
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/recipe-manager.git
   cd recipe-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   DB_STRING=mongodb://localhost:27017/recipeDB
   SESSION_SECRET=your_secret_key_here
   PORT=8000
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:8000`

---

## 📖 Usage

1. **Sign Up** - Create a new account
2. **Log In** - Access your personal dashboard
3. **Add Recipe** - Click "Add Recipe" and fill in the details
4. **Manage Recipes** - Edit or delete your own recipes
5. **Explore** - Browse public recipes from other users
6. **Log Out** - Securely end your session

---

## 📸 Screenshots

> Add screenshots of your application here to showcase the UI

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License 

---

## 👤 Author

**Absar Ahmad**

- GitHub: [@your-username](https://github.com/absar22)
- LinkedIn: [Your LinkedIn](https://www.linkedin.com/in/absar22/)

---

## 🙏 Acknowledgments

- Passport.js for authentication
- MongoDB for database management
- Express.js community for excellent documentation

---

<div align="center">
  Made with Absar who loves to eat
</div>