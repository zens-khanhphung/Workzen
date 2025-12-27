# Task Management System 🚀

A modern, real-time task management web application built with React, TypeScript, Vite, and Firebase Realtime Database.

**Live Demo:** https://taskmanagement-no1.web.app

## ✨ Features

- 🔥 **Real-time Synchronization** - Instant updates across all clients
- 📝 **Request Management** - Full CRUD operations for work requests
- 👥 **Department Management** - Organize by departments
- 🔔 **Live Notifications** - Real-time notification system
- 🌐 **Multi-language** - Vietnamese & English support
- 📱 **Responsive Design** - Mobile, tablet, and desktop
- 🎨 **Modern UI** - Clean, professional interface

## 🛠️ Tech Stack

- React 19 + TypeScript + Vite
- Firebase Realtime Database
- Tailwind CSS
- React Router v7
- Radix UI Components
- Recharts for data visualization
- i18next for internationalization

## 🚀 Quick Start

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/task-management.git

# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:5173

## 🔥 Firebase Configuration

Firebase config is included in the code - this is **safe** for client-side apps!

Security is handled by Firebase Security Rules on the server, not by hiding the config.

### Production Security Rules

Update rules in Firebase Console → Realtime Database → Rules:

```json
{
  "rules": {
    "requests": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

## 📦 Deployment

```bash
# Build
npm run build

# Deploy to Firebase Hosting
npx firebase deploy --only hosting
```

## 📝 Available Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run preview` - Preview build
- `npm run lint` - Run linter

## 🌟 Key Features

### Auto-seeding
First-time load automatically populates database with sample data

### Real-time Updates
Changes sync instantly using Firebase listeners - no polling needed

### Request Workflow
Create → Assign → Track → Complete with status updates and comments

## 📄 License

MIT License - feel free to use for your projects!

## 👤 Author

Built with ❤️ using modern web technologies
