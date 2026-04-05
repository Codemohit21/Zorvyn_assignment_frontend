# Zorvyn Finance Dashboard

A comprehensive, responsive, and visually modern finance management dashboard built with React and Vite. This project provides full capabilities for tracking, analyzing, and visualizing personal or business transactions. 

## Features

- **Robust Dashboard**: A centralized overview of your financial health, featuring high-level summary cards (Balance, Income, Expenses).
- **Advanced Visualizations**:
  - *Balance Trend*: A seamless Recharts `<AreaChart>` mapping running cumulative balance over time.
  - *Spending Breakdown*: A sophisticated Recharts `<PieChart>` donut visualization that smartly aggregates and groups trivial expenses ( < 5% ) into an "Other" category to preserve semantic interface readability.
- **Dynamic Dual-Theming Architecture**: Absolute, globally-bound fluid theming supporting both Light and Dark modes. Features bespoke CSS variables mapping to gradients, panel backgrounds, text borders, and semantic constraints natively without hardcoded overlaps.
- **Transactions Management**: Complete tabular view of all ingested data, with built-in filtering mechanisms mapping strictly to categorical inputs.
- **Built-in Insights Engine**: An integrated algorithmic text-generation tool abstracting your highest costs and giving tangible metrics directly into the footer nodes of charts and on the dedicated Insights Page.
- **Role-Based Configuration**: Integrated mock-state toggles demonstrating component limitation configurations between Admin and Viewer classes.

## Tech Stack

- **Framework**: `React.js` (JavaScript) bootstrapped via `Vite`
- **Styling**: Vanilla `CSS` (Bespoke Glassmorphism variables setup) + CSS Grid / Flexbox mapping
- **Charts**: `Recharts` (Line, Area, Pie, Tooltips)
- **Icons**: `Lucide-React` & native SVGs
- **State Management**: React Context Engine (`FinanceContext`) mapped natively to browser `localStorage` to ensure persistence across sessions.

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd zorvyn_frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   *(Ensure you have Node.js and npm installed on your machine)*

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View locally:**
   Open your browser and navigate to `http://localhost:5173/`

## Core Architecture Highlights

- `index.css`: The central nervous system of the application styling, containing all Light/Dark variables, CSS animations `(--transition-theme)`, custom scrollbars, and core global elements.
- `mockData.js`: Centralized array engine powering realistic default information seeding for new users to evaluate capabilities.
- `formatters.js`: Strictly isolated utility functions applying native `Intl.NumberFormat('en-IN')` logic for Rupee translations and `compact` visualization parameters allowing charts to not clip wide numbers.

## Future Roadmap

- [ ] Transition `localStorage` persistence layer to an external API/Cloud Database
- [ ] Implement secure Provider-wrapped real Authentication.
- [ ] Establish Date-range bounds for Transaction filtering in Recharts instances.
