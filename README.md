#  E-Commerce Frontend (React + Vite + Tailwind)

A modern e-commerce frontend built with **React (19)**, **Vite**, and
**Tailwind CSS**.\
This project serves as a **scalable UI template** for building
production-grade online stores with a clean, component-driven
architecture.

> ✔ Suitable for **learning**, **portfolio**, or as a **base for a MERN
> full-stack application**\
> ✔ Includes responsive layout & modular components\
> ✔ Codebase ready for backend integration, state management & CI setup

---

##  Tech Stack

- **React 19** --- UI library\
- **Vite** --- lightning-fast dev server & bundler\
- **Tailwind CSS** --- utility-first styling\
- **Swiper.js** --- sliders/carousels\
- **ESLint + Prettier** --- linting & formatting

---

##  Quick Start

### **Prerequisites**

- Node.js **16+**
- npm (included with Node)

### **Install dependencies**

```bash
npm ci
```

### **Run development server**

```bash
npm run dev
```

### **Build for production**

```bash
npm run build
```

### **Preview production build**

```bash
npm run preview
```

### **Lint the project**

```bash
npm run lint
```

---

##  Project Structure

    e-commerce/
    │
    ├── public/                 # Static assets (hero, promo, product images)
    ├── index.html              # App HTML entry
    ├── package.json
    ├── vite.config.js
    ├── eslint.config.js
    │
    └── src/
        ├── main.jsx            # React entry point
        ├── App.jsx             # Root component
        ├── index.css           # Tailwind + global styling
        │
        ├── data/               # Static JSON-like data
        │   ├── cartData.js
        │   ├── categoryData.js
        │   └── heroSlides.js
        │
        ├── pages/              # Page-level components
        │   └── HomePage.jsx
        │
        ├── components/
        │   ├── common/         # Shared UI (Button, SectionHeader, etc.)
        │   ├── sections/       # Home page sections
        │   │   ├── FlashSales
        │   │   ├── BestSelling
        │   │   ├── Explore
        │   │   ├── NewArrival
        │   │   └── Features
        │   │
        │   ├── Header.jsx
        │   ├── Footer.jsx
        │   ├── TopHeader.jsx
        │   ├── LeftSideSection.jsx
        │   └── RightSideSection.jsx
        │
        └── assets/             # SVGs & icons

---

## Screenshorts

### Home Page

![alt text](src/assets/screenshorts/image-1.png)
![alt text](src/assets/screenshorts/image-2.png)
![alt text](src/assets/screenshorts/image-3.png)
![alt text](src/assets/screenshorts/image-4.png)
![alt text](src/assets/screenshorts/image-5.png)
![alt text](src/assets/screenshorts/image-6.png)
![alt text](src/assets/screenshorts/image-7.png)
![alt text](src/assets/screenshorts/image-8.png)

### Contact page

![alt text](src/assets/screenshorts/image-9.png)

### Sign up page

![alt text](src/assets/screenshorts/image-10.png)

### Login page

![alt text](src/assets/screenshorts/image-11.png)

### Wishlist page

![alt text](src/assets/screenshorts/image-12.png)

### cart

![alt text](src/assets/screenshorts/image-13.png)

### Billing Details

![alt text](src/assets/screenshorts/image-14.png)

### Product Details

![alt text](src/assets/screenshorts/image-15.png)

---

## Home Page Composition

`HomePage.jsx` renders the full layout:

- Top Header\
- Main Header\
- Left Sidebar Categories\
- Hero Section\
- Flash Sales\
- Categories\
- Best Selling Products\
- Promo Section\
- Explore Section\
- New Arrivals\
- Features Grid\
- Footer

State is minimal and localized (example: toggle for Flash Sales "show
all" mode).

---

##  Scripts (from package.json)

Script Description

---

`npm run dev` Start dev server
`npm run build` Production build
`npm run preview` Preview built site
`npm run lint` Run ESLint

---

## 🔧 Recommendations (Future Enhancements)

These are **non-blocking**, but helpful for making this
production-ready:

### ✔ Improvements

- Convert project to **TypeScript** or add `prop-types`
- Add **Vitest + React Testing Library** (unit & UI tests)
- Add **GitHub Actions CI** for lint + build
- Improve folder naming (`AccountDropDwon` → `AccountDropdown`,
  `catagory` → `category`)
- Use `tailwind.config.js` for shared spacing, colors & breakpoints
- Expand cart & wishlist logic using React Context + persistence

### ✔ Possible MERN Integration

If later upgraded to MERN: - Add Express backend\

- MongoDB for products, users, cart, orders\
- JWT-based authentication\
- Admin dashboard for product management

---

##  Contributing

1.  Fork the repo\
2.  Create a new branch: `feature/my-feature`\
3.  Run `npm run lint` before committing\
4.  Open a Pull Request with a clear description

---
