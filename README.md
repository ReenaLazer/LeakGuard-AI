# 🚀 LeakGuard AI – Hidden Subscription & Recurring Payment Leak Detector

LeakGuard AI is an AI-powered FinTech web application that helps users identify hidden subscriptions, recurring payment leaks, and unnecessary expenses from their transaction history. The platform automatically detects recurring payments, calculates a Leak Score, provides personalized AI recommendations, and generates downloadable financial reports.

---

## 📌 Problem Statement

**Domain:** FinTech

### Hidden Subscription & Recurring Payment Leak Detector

Many users unknowingly lose money every month due to forgotten subscriptions, unnoticed price increases, and recurring payments hidden inside bank statements, SMS alerts, or email notifications.

LeakGuard AI solves this problem by automatically analyzing transaction data to identify recurring subscriptions, detect pricing anomalies, and provide actionable recommendations for reducing unnecessary expenses.

---

## ✨ Features

- 🔐 Secure User Authentication (Login & Registration)
- 📄 Upload Bank Statements (CSV)
- 🔍 Automatic Subscription Detection
- 💰 Monthly Subscription Cost Analysis
- 📈 Spending Analytics Dashboard
- 📊 Interactive Charts & Visualizations
- 🤖 AI Financial Advisor (Powered by Groq LLM)
- 📉 Leak Score Calculation
- 💡 Personalized Subscription Recommendations
- 🏷 Merchant Logo Recognition
- 📑 PDF Report Generation
- 🌙 Light & Dark Theme Support
- ⚙ User Profile Management

---

## 🏗 System Workflow

```text
User Login/Register
        │
        ▼
Upload CSV Bank Statement
        │
        ▼
Transaction Processing
        │
        ▼
Recurring Subscription Detection
        │
        ▼
Price Increase Analysis
        │
        ▼
Leak Score Calculation
        │
        ▼
Analytics Dashboard
        │
        ▼
AI Financial Advisor
        │
        ▼
PDF Report Generation
```

---

## 🛠 Technology Stack

### Frontend
- React.js
- TypeScript
- Tailwind CSS
- TanStack Router
- Chart.js
- Lucide React

### Backend & Database
- Supabase Authentication
- Supabase PostgreSQL Database

### Artificial Intelligence
- Groq API (Large Language Model)

### Other Tools
- CSV Parser
- PDF Report Generator
- Git & GitHub

---

## 📊 Dashboard Overview

The dashboard provides users with:

- Monthly Subscription Cost
- Active Subscriptions
- Leak Score
- Estimated Monthly Savings
- Spending Trend Analysis
- Category-wise Spending
- Recent Subscription Activity

---

## 🤖 AI Financial Advisor

The integrated AI advisor analyzes user transaction history and provides personalized recommendations such as:

- Cancel unused subscriptions
- Downgrade expensive plans
- Monitor recurring expenses
- Reduce unnecessary spending
- Optimize monthly subscription costs

---

## 📁 Project Structure

```
src/
│
├── components/
├── context/
├── lib/
├── routes/
│   ├── login.tsx
│   ├── register.tsx
│   ├── dashboard.tsx
│   ├── upload.tsx
│   ├── subscriptions.tsx
│   ├── analytics.tsx
│   ├── advisor.tsx
│   └── settings.tsx
│
├── styles.css
└── main.tsx
```

---

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/your-username/LeakGuard-AI.git
```

### Navigate to the Project

```bash
cd LeakGuard-AI
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root and add:

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
VITE_GROQ_API_KEY=YOUR_GROQ_API_KEY
```

### Start the Development Server

```bash
npm run dev
```

---

## 📷 Application Modules

- User Login & Registration
- Dashboard
- Upload Statement
- Subscription Detection
- Analytics
- AI Advisor
- Settings
- PDF Report

---

## 🎯 Future Enhancements

- Bank API Integration
- SMS Transaction Analysis
- Email Receipt Parsing
- Mobile Application
- Multi-Bank Support
- UPI Transaction Analysis
- Automatic Subscription Cancellation
- AI Budget Planning
- Expense Prediction using Machine Learning

---

## 👥 Team Members

- Reena Evelin John
- Team Member 2
- Team Member 3
- Team Member 4

---

## 📜 License

This project was developed for educational and hackathon purposes.

---

## ⭐ Acknowledgements

- React.js
- Supabase
- Groq AI
- Tailwind CSS
- TanStack Router
- Chart.js
- Lucide React

---

## 💙 Thank You

If you found this project useful, please consider giving it a ⭐ on GitHub.