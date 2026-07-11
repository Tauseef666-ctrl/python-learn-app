<div align="center">

<img src="screenshots/screenshot.png" alt="Python Learn App" width="300"/>

# Python 💻

### Interactive Python Learning Platform for Beginners

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Capacitor](https://img.shields.io/badge/Capacitor-7-119EFF?style=flat-square&logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![Pyodide](https://img.shields.io/badge/Pyodide-0.26-FFBD33?style=flat-square&logo=python&logoColor=white)](https://pyodide.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Stars](https://img.shields.io/github/stars/Tauseef666-ctrl/python-learn-app?style=flat-square&color=yellow)](https://github.com/Tauseef666-ctrl/python-learn-app/stargazers)
[![Issues](https://img.shields.io/github/issues/Tauseef666-ctrl/python-learn-app?style=flat-square&color=red)](https://github.com/Tauseef666-ctrl/python-learn-app/issues)
[![Downloads](https://img.shields.io/github/downloads/Tauseef666-ctrl/python-learn-app/total?style=flat-square&color=brightgreen)](https://github.com/Tauseef666-ctrl/python-learn-app/releases)

---

**Learn Python from zero to hero — right from your phone.**

No server. No ads. No account needed. Just you, your device, and Python.

[Download APK](#-download) • [Run in Browser](#-run-in-browser) • [Features](#-features) • [Source Code](python-learn-app/) • [Contributing](#-contributing)

</div>

---

## Download

### Android APK

**[⬇ Download Python-learn-app.apk](https://github.com/Tauseef666-ctrl/python-learn-app/releases/download/v1.0.0/python-learn-app.apk)** (5.6 MB)

> Enable "Install from unknown sources" in your Android settings if prompted.

### Run in Browser (No Install Needed)

```bash
# Clone the repo
git clone https://github.com/Tauseef666-ctrl/python-learn-app.git

# Navigate to the app folder
cd python-learn-app/python-learn-app

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open `http://localhost:5173` in your browser — the full app runs in-browser via Pyodide (WebAssembly).

---

## About

**Python 💻** is a complete interactive Python learning platform designed for absolute beginners. It runs **100% offline** with real Python code execution powered by Pyodide (WebAssembly) — no server, no internet required after first load.

### Why Python 💻?

| Feature | Details |
|---------|---------|
| **23 Chapters** | From `print("Hello")` to OOP and data structures |
| **Real Code Execution** | Run Python directly in the app via Pyodide |
| **Gamified Learning** | XP, levels, streaks, badges, and achievements |
| **Boss Level Arena** | Build your own game in 10 guided levels |
| **Fully Offline** | Works without internet after first load |
| **No Ads / No Login** | Your progress, your data, your device |
| **Dark Hacker UI** | Glassmorphism, matrix rain, terminal effects |
| **Android + Browser** | APK for mobile, or run in any browser |

---

## Features

### Learning System
- **Structured Lessons** — theory, examples, challenges, quizzes per chapter
- **Interactive Code Editor** — syntax-highlighted editor with real-time execution
- **Auto-Grading** — your code is tested against expected outputs automatically
- **Adaptive Difficulty** — adjusts based on your performance

### Gamification
- **XP & Leveling** — earn XP for every completed challenge
- **Daily Streaks** — track your consistency
- **Badges & Trophies** — unlock achievements as you progress
- **Boss Level** — 10-level capstone where you build a complete game

### Unique Features
- **Skill Tree Map** — visual network graph of your learning path
- **The Oracle** — offline rubber-duck mentor
- **White-Hat Track** — cybersecurity-themed Python challenges
- **Code Golf Mode** — compare your solution to the shortest known
- **Unlockable Terminal Skins** — earn new color themes with XP
- **Konami Code Easter Egg** — hidden bonus chapter
- **Completion Certificates** — downloadable PDF certificates
- **Export Your Game** — save your Boss Level project as a `.py` file

### Practice Modes
- Practice Arena • Daily Challenge • Code Riddles • Debug the Hacker • Predict the Output • Speed Type

---

## Screenshots

<div align="center">

| Splash | Home | Code Editor |
|:---:|:---:|:---:|
| <img src="screenshots/screenshot.png" width="200"/> | Dashboard with XP & chapters | Run Python in-app |

</div>

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI framework |
| **TypeScript 5.7** | Type-safe code |
| **Vite 6** | Fast build tool |
| **Capacitor 7** | Android APK packaging |
| **Pyodide 0.26** | Python in browser (WebAssembly) |
| **Zustand 5** | State management |
| **Framer Motion 12** | Smooth animations |
| **CodeMirror 6** | Code editor |
| **IndexedDB** | Local data storage |

---

## Source Code

The full source code is in the [`python-learn-app/`](python-learn-app/) folder.

```
python-learn-app/
├── src/
│   ├── components/     # 12 reusable UI components
│   ├── screens/        # 9 app screens
│   ├── data/           # Chapter content & themes
│   ├── store/          # Zustand state management
│   └── utils/          # Pyodide, DB, certificates
├── package.json
└── README.md           # Detailed source code docs
```

See the [source code README](python-learn-app/README.md) for detailed architecture docs.

---

## Contributing

Contributions welcome! See [CONTRIBUTING.md](python-learn-app/CONTRIBUTING.md) for the full guide.

**Quick start:**
```bash
# Fork the repo on GitHub, then:
git clone https://github.com/YOUR_USERNAME/python-learn-app.git
cd python-learn-app/python-learn-app
npm install
npm run dev

# Make changes, then:
git add .
git commit -m "Your feature"
git push origin main
# Open a Pull Request on GitHub
```

---

## License

This project is licensed under the **MIT License** — see [LICENSE](python-learn-app/LICENSE) for details.

---

<div align="center">

**Built with Python 💻 — because everyone deserves to learn to code.**

If this helped you, consider giving it a ⭐

</div>
