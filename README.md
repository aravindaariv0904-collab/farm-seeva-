[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://aravind-aariv-farmseeva.netlify.app)\n\n# 🌾 Farm Seeva Client Prototype 🌱

[![CI Status](https://github.com/aravindaariv0904-collab/farm-seeva-/actions/workflows/ci.yml/badge.svg)](https://github.com/aravindaariv0904-collab/farm-seeva-/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite)](https://vitejs.dev/)

**Farm Seeva Client Prototype** is a comprehensive, multilingual mobile-first web application frontend designed for Indian farmers. It serves as a static UI prototype for the full-stack [FARMSEVVA Monorepo](https://github.com/aravindaariv0904-collab/FARMSEVVA), proving the user onboarding flows, language configurations, and local-first UI layouts.

---

## 🚀 Features
- **Multilingual Support**: Choose from various Indian languages to ensure the app is accessible to farmers across different regions.
- **Secure Authentication**: Phone number-based login using secure OTP verification.
- **Farmer Profile & Setup**: Comprehensive onboarding collecting farm size, soil test results (pH, macronutrients, micronutrients), and preferred cropping systems.
- **Irrigation Management**: Tailored options for rainfed, borewell, canal, drip, and sprinkler systems.
- **Interactive Dashboard**: A unified view of weather, active recommendations, soil health summary, and recent notifications.
- **Terra AI**: An intelligent assistant providing real-time answers to agricultural queries.
- **Financial Planner**: Tools to estimate crop costs, potential revenue, and overall profitability.
- **Market Analysis**: Stay updated with current market rates for different crops.
- **Government Schemes**: Explore and apply for agricultural schemes and subsidies.
- **Actionable Recommendations**: AI-driven suggestions based on soil health and weather patterns.

---

## 🛠️ Technical Stack
- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM (v6)
- **Styling**: Vanilla CSS with comprehensive CSS variables for consistent theming and dark mode readiness.
- **Icons**: Lucide React
- **Architecture**: Context API for global state management (e.g., `LanguageContext`).

---

## 📁 Project Structure
```text
farm-seeva/
├── public/                 # Static assets (favicon, etc.)
├── src/                    # Source files
│   ├── assets/             # Images, SVG icons
│   ├── contexts/           # React Context (e.g., LanguageContext)
│   ├── mockData/           # Fallback dummy data while connecting to APIs
│   ├── pages/              # Main application screens (Login, Dashboard, Setup...)
│   ├── utils/              # Helper functions (e.g., translation keys)
│   ├── App.jsx             # Main router configuration
│   ├── index.css           # Global styles and design tokens
│   └── main.jsx            # Application entry point
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

---

## 🔧 Installation & Setup

### Prerequisites
Make sure you have Node.js 18+ installed on your system.

### Installation
```bash
git clone https://github.com/aravindaariv0904-collab/farm-seeva-.git
cd farm-seeva-
npm install
```

### Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
