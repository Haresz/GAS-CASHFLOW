# 💰 Keuangan Pribadi - Personal Finance Tracker

A modern, full-stack React application for tracking personal finances with a clean, intuitive interface. Built with React, Vite, and Tailwind CSS, this app helps you manage your income and expenses efficiently with real-time data synchronization using a Go REST API backend.

## 📋 Description

Keuangan Pribadi (Personal Finance Tracker) is a comprehensive financial management application designed to solve the common problem of tracking personal finances without complex software. Whether you're managing household expenses, tracking business transactions, or just want to keep an eye on your spending habits, this app provides everything you need in one place.

**Key Problem Solved**: Many finance tracking tools are either too complex or require expensive subscriptions. This project offers a free, open-source alternative that leverages a Go REST API for data storage, making it accessible to everyone while maintaining data privacy and ease of use.

## 🛠️ Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Go](https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white)

- **Frontend Framework**: React 19.2.4
- **Build Tool**: Vite 8.0.1
- **Styling**: Tailwind CSS 4.2.2 (with Dark Mode)
- **Icons**: Lucide React 1.7.0
- **Backend**: Go REST API (Gin framework, SQLite)
- **Code Quality**: ESLint with React Hooks and Refresh plugins
- **Language**: JavaScript (ES6+)

## ✨ Features

- **📊 Financial Dashboard**
  - Real-time summary of total income, expenses, and current balance
  - Color-coded indicators for quick financial overview
  - Automatic balance calculation

- **💳 Transaction Management**
  - Add, edit, and delete transactions with ease
  - Form validation to ensure data accuracy
  - Support for both income and expense types
  - Custom categories and descriptions

- **🔍 Advanced Filtering & Search**
  - Search transactions by category or description
  - Filter by date range (custom or preset periods)
  - Quick presets: Last 7 days, Last 30 days, This Month, Last Month
  - Sort transactions by date, category, or amount
  - Pagination support for large datasets

- **🌙 Dark Mode Support**
  - Automatic system preference detection
  - Manual toggle for light/dark themes
  - Smooth theme transitions with localStorage persistence

- **📱 Responsive Design**
  - Mobile-first approach
  - Optimized for all screen sizes
  - Touch-friendly interface

- **💱 Currency Formatting**
  - Indonesian Rupiah (IDR) currency formatting
  - Proper number localization for Indonesian users

- **🔄 Real-time Synchronization**
  - Instant data updates via Go REST API
  - Refresh button for manual data reload
  - Loading states and error handling

## 📸 Preview

> *Add your screenshots or GIF demo here to showcase the application's interface and functionality.*

**Screenshots coming soon!**

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed on your machine:
- Node.js (v18 or higher)
- npm or yarn or pnpm

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/show-cashflow.git
cd show-cashflow
```

### Step 2: Install Dependencies

```bash
npm install
```

Or using yarn:
```bash
yarn install
```

Or using pnpm:
```bash
pnpm install
```

### Step 3: Configure API (Optional)

The application comes pre-configured with a production API endpoint via `.env`. If you want to use your own Go backend:

1. Set up the Go REST API following the [go-cashflow-rest-api](https://github.com/Haresz/go-cashflow-rest-api) repository

2. Copy the example environment file:
```bash
cp .env.example .env
```

3. Edit `.env` and update the `VITE_API_BASE_URL` with your API URL:
```
VITE_API_BASE_URL=https://your-api-domain.com
```

> **Note**: The current repository includes a pre-configured `.env` file. If you want to use your own backend, follow the steps above.

### Step 4: Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 💻 Usage

### Running in Development Mode

```bash
npm run dev
```

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

### Previewing Production Build

```bash
npm run preview
```

### Running Linter

```bash
npm run lint
```

## 📁 Folder Structure

```
show-cashflow/
├── public/                      # Static assets
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/                    # API integration layer
│   │   └── sheets.js           # REST API calls
│   ├── components/             # React components
│   │   ├── ConfirmDialog.jsx   # Delete confirmation dialog
│   │   ├── Modal.jsx           # Generic modal component
│   │   ├── Summary.jsx         # Financial summary cards
│   │   ├── ThemeToggle.jsx     # Dark/Light mode toggle
│   │   ├── TransactionFilters.jsx  # Search and filter controls
│   │   ├── TransactionForm.jsx      # Add/Edit transaction form
│   │   └── TransactionList.jsx      # Transaction display table
│   ├── utils/                  # Utility functions
│   │   └── format.js           # Currency and date formatting
│   ├── App.jsx                 # Main application component
│   ├── index.css               # Global styles and Tailwind imports
│   └── main.jsx                # Application entry point
├── .gitignore                  # Git ignore rules
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML template
├── package.json                # Project dependencies
├── tailwind.config.js          # Tailwind CSS configuration
├── vite.config.js              # Vite build configuration
└── README.md                   # This file
```

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

### How to Contribute

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit Your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style and conventions
- Write clean, readable code with meaningful variable names
- Test your changes thoroughly before submitting
- Update documentation as needed
- Be respectful and constructive in code reviews

## 📞 Contact

Feel free to reach out with questions, suggestions, or just to say hi!

- **GitHub**: [@your-username](https://github.com/your-username)
- **Email**: your.email@example.com
- **Project Link**: [https://github.com/your-username/show-cashflow](https://github.com/your-username/show-cashflow)

---

**Note**: This project was built with ❤️ using React and Vite. If you find it helpful, please consider giving it a ⭐ on GitHub!
