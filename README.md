# Farm Seeva 🌱

**Farm Seeva** is a comprehensive, multilingual mobile application for Indian farmers that serves as a one-stop ecosystem for AI-driven crop recommendations, financial planning, market analysis, and government scheme integration. The app's core mission is to empower farmers with data-driven insights to maximize yield, profitability, and sustainability.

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

## 🛠️ Technical Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM (v6)
- **Styling**: Vanilla CSS with comprehensive CSS variables for consistent theming and dark mode readiness.
- **Icons**: Lucide React
- **Architecture**: Context API for global state management (e.g., `LanguageContext`).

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

## 🔧 Installation & Setup

To run this project locally, follow these steps:

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <repository-url>
   cd farm-seeva
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## 🎨 Design System

Farm Seeva uses a consistent, nature-inspired design system:
- **Primary Color**: Terra Green (`#10b981` / `#059669`)
- **Secondary Highlights**: Harvest Gold (`#f59e0b`) & Soil Brown (`#78350f`)
- **Backgrounds**: Slate grays and soft whites for a clean "glassmorphism" look ensuring readability in outdoor environments.
- **Typography**: Clean, sans-serif fonts optimized for mobile readability.

## 📄 License
This project is proprietary and confidential.

---
*Built with ❤️ to empower the farmers of India.*
