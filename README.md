<div align="center">
  <img src="./resources/logo.jpg" alt="Sonder Logo" width="220" style="border-radius: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.15); border: 1px solid rgba(255,255,255,0.1);" />
  
  # Sonder
  
  **A Next-Generation, Aesthetic Social Networking Platform with Procedural 3D Visuals, Context-Based Security, and Automated NLP Content Moderation.**
  
  [![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
  [![React](https://img.shields.io/badge/Frontend-React%2018-blue)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Backend-Node.js-green)](https://nodejs.org/)
  [![Three.js](https://img.shields.io/badge/Visuals-Three.js%20%2F%20Fiber-lightgrey)](https://threejs.org/)
</div>

---

> **Sonder** *(n.)*: The realization that each random passerby is living a life as vivid and complex as your own, populated with their own ambitions, friends, routines, and worries.

**Sonder** is a modern, high-end social networking application built on the MERN stack. Designed with a sleek dark-theme aesthetic, it integrates fluid physics-based 3D animations, an Instagram-style grid layout, explore discovery feeds, context-aware account protection, and automated natural language processing (NLP) content moderation.

---

## 🎨 Premium Visuals & Interaction Design

*   **Interactive 3D Environments**: Built with Three.js, React Three Fiber (R3F), and Drei, featuring floating 3D particle spheres that react to cursor movements on the login portals, and a draggable wireframe globe mapping user session locations.
*   **Aesthetic Theme Customization**: Context-based theme engine supporting seamless dark/light styling with Sun and Moon togglers.
*   **Instagram-Style Profiles**:
    *   Unified grid display showing posts in a clean **3-column square grid**.
    *   Interactive hover overlays showing likes and comments counts (`Heart` and `MessageCircle` stats) instantly.
    *   Aesthetic text-only post fallbacks rendered with beautiful abstract gradients.
    *   Instant profile picture updating directly through the edit modal via a multipart Form-Data interface.
*   **Explore & Blended Feeds**: An algorithmic feed blending subscribed community updates with discoverable posts, displaying a fully populated Explore Feed for new users.
*   **Micro-Interactions**: Hover and click spring feedback on navigation tabs, sidebars, buttons, and heart-burst confetti on post likes (powered by Framer Motion and Canvas-Confetti).

---

## 🔒 Advanced Core Features

### 1. Automated Content Moderation (NLP)
Sonder ensures healthy communities by running automated content safety filters on all text-based submissions before they are published:
*   **Perspective API**: Filters out toxicity, harassment, and profanity.
*   **TextRazor / Hugging Face Interface APIs**: Categorizes post domains to detect category mismatches and spam.
*   **Moderator Review Queue**: Allows users to flag posts, routing flagged items to community moderators for manual verification.

### 2. Context-Based Authentication & AES Security
Sonder actively protects user profiles against hijacking attempts:
*   **Context-Aware Checks**: Tracks logins using geographic coordinates, IP addresses, browser agents, and operating system platforms.
*   **AES Database Encryption**: Cryptographically secures all session profile keys.
*   **Verification Challenge**: Sends challenge-response verification emails when suspicious login shifts are detected.
*   **Session Management**: A profile dashboard to manage, verify, or block connected devices and locations.

---

## 🛠️ Technology Stack

*   **Frontend**: React (v18), Redux Toolkit, Framer Motion, Three.js, React Three Fiber, React Three Drei, Tailwind CSS, Lucide React, Axios.
*   **Backend**: Node.js, Express, Passport.js (JWT), Mongoose, Multer (multipart storage), Nodemailer, Crypto-js (AES-256).
*   **Database**: MongoDB Atlas.
*   **API Integrations**: Google Perspective API, Cloudflare DNS, Google DoH, TextRazor API, Hugging Face Hub.

---

## 📂 Project Architecture

```text
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/         # Shared visual components, 3D Canvas
│   │   ├── hooks/              # Theme & active state contexts
│   │   ├── pages/              # Sonder Page routing views
│   │   ├── redux/              # Global state slices & action drivers
│   │   └── utils/              # Document title modifiers
│   └── package.json
│
├── server/                     # Express Backend
│   ├── config/                 # DB connection configs & passport strategy
│   ├── controllers/            # Post feeds & authentication handlers
│   ├── middlewares/            # NLP analyzes & JWT validators
│   ├── models/                 # Database Mongoose Schemas
│   └── scripts/                # Database population scripts
```

---

## ⚡ Getting Started & Installation

### Prerequisites
*   Node.js (v16+)
*   MongoDB Atlas Account (or local MongoDB database service)

### 1. Installation
Clone the repository and install dependency bundles in both project folders:
```bash
# Clone the repository
git clone https://github.com/your-username/Sonder.git
cd Sonder

# Install client packages
cd client && npm install

# Install server packages
cd ../server && npm install
```

### 2. Configuration
Create a `.env` file in the `server` directory and configure the database link:
```env
# server/.env
CLIENT_URL=http://localhost:3000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/db_socialecho?retryWrites=true&w=majority
PORT=4000
SECRET=your_jwt_secret
REFRESH_SECRET=your_jwt_refresh_secret
```

Create a `.env` file in the `client` directory:
```env
# client/.env
REACT_APP_API_URL=http://localhost:4000
```

### 3. Database Seeding
To populate the database with default communities and moderation rules, run the database seeder:
```bash
cd server
node scripts/add-community.js
```

---

## 🚀 One-Click Launch (Windows Developer Shortcut)

To run the application, navigate to the root directory and run the launcher batch script:
```bash
# Double click the batch file in File Explorer, or run:
run.bat
```
*   This will concurrently spin up the Node Express server on [http://localhost:4000](http://localhost:4000) and the React frontend on [http://localhost:3000](http://localhost:3000) in separate, active terminal windows.

* [https://sonder-frontend-three.vercel.app/](https://sonder-frontend-three.vercel.app/)
---

## 📄 License
Licensed under the [MIT License](LICENSE).
