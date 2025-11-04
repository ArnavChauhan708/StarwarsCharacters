# 🌌 Star Wars Character Explorer

A React-based web app that fetches and displays Star Wars characters using the [SWAPI](https://swapi.dev/) API.  
The app includes a local proxy server to bypass CORS issues, detailed character info (species, homeworld, and films), and a colorful, dynamic UI built with modern React hooks.

---

## 🚀 Features

✅ **Character Grid** – Displays all Star Wars characters with name, species, and homeworld.  
✅ **Detailed Modal View** – Click any character to view detailed info and films.  
✅ **CORS-safe Fetching** – Uses a local Express proxy server to fetch data from SWAPI without browser CORS issues.  
✅ **Dynamic Accent Colors** – Each species has a unique accent color.  
✅ **Component-based Architecture** – Clean and modular React + Vite + Tailwind setup.  
✅ **Mock Authentication** *(optional bonus)* – Includes a fake login screen with mocked JWT token and silent refresh logic.  

---

## 🧰 Tech Stack

- **Frontend:** React + Vite + TailwindCSS  
- **State Management:** React Hooks  
- **Backend (Proxy):** Express.js  
- **Data Source:** [SWAPI.dev API](https://swapi.dev/)  

---

## 🛠️ How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/starwars-explorer.git
cd starwars-explorer
```

### 2. Install Dependencies

```bash
yarn
# or
npm install
```

### 3. Start the Local Proxy Server (to fix CORS)

In a **new terminal tab**, run:
```bash
node server.js
```

This will start an Express server at  
👉 `http://localhost:4000`

### 4. Start the Frontend App

In another terminal, run:
```bash
yarn dev
# or
npm run dev
```

Then visit:
👉 `http://localhost:5173`

The frontend will automatically route API requests through your local proxy to SWAPI.

---

## 🧪 Bonus Features Implemented

- Mock **Login Page** with fake credentials and a simulated JWT token.  
- **Silent token refresh** logic (mocked, no backend required).  
- Error handling for API fetch failures.  
- Loading states and graceful fallback UI.  

---

## 📂 Project Structure

```
zippie/
├── server.js                # Local proxy server for CORS-safe SWAPI calls
├── src/
│   ├── hooks/
│   │   └── useCharacters.js # Fetches and merges all SWAPI data
│   ├── components/          # UI components (CharacterGrid, Card, Modal, etc.)
│   ├── pages/
│   │   ├── Login.jsx        # Mock login screen
│   │   └── Home.jsx         # Main character dashboard
│   ├── App.jsx              # App routes
│   └── main.jsx             # React entry point
├── index.css
├── package.json
└── README.md
```

---

## 💡 Notes

- SWAPI doesn’t send `Access-Control-Allow-Origin` headers, so the **local proxy** is required.
- The proxy safely forwards all requests from `/proxy?url=<target>` to the actual SWAPI endpoint.

---

## 🧑‍💻 Author

**Arnav Chauhan**  
Frontend Developer | MERN Stack Enthusiast  
