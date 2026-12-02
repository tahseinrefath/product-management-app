# 📦 Product Management Application

A modern, responsive **Product Management** web application built with **React.js**, **Vite**, and **Tailwind CSS**, featuring a clean glassmorphic SaaS dashboard with a soft lavender-to-peach gradient backdrop and crisp white cards.

![React](https://img.shields.io/badge/React-19-5B46D6?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-5B46D6?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-5B46D6?style=for-the-badge&logo=tailwindcss&logoColor=white)

---

## ✨ Features

- **📊 Dynamic Dashboard Summary** — Real-time counts for **Total Products**, **Active Products**, and **Out-of-Stock Products**.
- **📋 Responsive Product Listing** — Clean table view on desktop and card layout on mobile devices.
- **➕ Add & Edit Products** — Modal form with full field validation (name, category, non-negative price, whole-number stock, and status).
- **🗑️ Delete with Confirmation** — Safe confirmation dialog before deleting single or multiple products.
- **🔍 Search, Filter & Sort**
  - Real-time search by product name
  - Filter by category (`Electronics`, `Furniture`, `Accessories`, `Other`)
  - Filter by price range (Min / Max)
  - Sort by price (Low to High / High to Low)
  - One-click **Reset Filters**
- **☑️ Bulk Actions**
  - Select individual products or **Select All** on the current page
  - **Bulk Status Update** (Set Active / Set Inactive)
  - **Bulk Duplicate / Copy** (creates independent copies with unique IDs)
  - **Bulk Delete** with confirmation
- **📄 Pagination** — Switch between **5** or **10** records per page with Previous/Next navigation and automatic page adjustment.
- **🔔 Toast Notifications** — Instant feedback for every user action.

---

## 🛠️ Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **React.js** | Functional components, Hooks (`useState`, `useMemo`, `useEffect`) |
| **Vite** | Fast development server and production bundler |
| **Tailwind CSS** | Utility-first responsive styling |
| **Lucide React** | Crisp, lightweight UI icons |

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── BulkActionsBar.jsx   # Bulk status update, duplicate/copy, and bulk delete
│   ├── ConfirmDialog.jsx    # Reusable confirmation modal for deletions
│   ├── DashboardSummary.jsx # Summary cards (Total, Active, Out-of-Stock)
│   ├── Pagination.jsx       # 5/10 per page selector and Previous/Next controls
│   ├── ProductFilters.jsx   # Search, category, price range, and price sorting
│   ├── ProductModal.jsx     # Add/Edit product modal with validation
│   ├── ProductTable.jsx     # Responsive desktop table & mobile card layout
│   └── Toast.jsx            # Action feedback notifications
├── data/
│   └── products.js          # Initial sample product data and categories
├── App.jsx                  # Main application state and orchestration
├── index.css                # Tailwind CSS & base theme styles
└── main.jsx                 # React DOM entry point
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open **`http://localhost:5173/`** in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 🌐 Live Demo

- **Live URL:** [https://product-management-jayam.netlify.app/](https://product-management-jayam.netlify.app/)

## 📸 Screenshots

_Add screenshots of the dashboard, product modal, filters, and bulk actions here before final submission._

