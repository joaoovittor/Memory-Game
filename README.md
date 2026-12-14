# 🎮 Memory Game

A modern, responsive web-based Memory Game built with vanilla HTML, CSS, and modular JavaScript (ES6+). Test your memory against the clock by matching all 8 pairs of cards before time runs out!

🔗 **[Live Demo](https://joaoovittor.github.io/Memory-Game/)**

---

## ✨ Features

- **Card Preview:** All cards are revealed for 2 seconds right after clicking **Start game** so you can memorize their positions.
- **Countdown Timer:** You have **02:00** to find all 8 pairs.
- **Time Penalty:** Every mismatched pair deducts **15 seconds** from your remaining time.
- **Dynamic Notifications:** Auto-dismissing status alerts for starting prompts, victory (displaying total completion time), and time-up states.
- **Anti-Cheat Safeguards:** Blocks card clicks during the initial preview, locks the board while evaluating pairs, and prevents image dragging (`draggable="false"`).
- **Live Stats:** Tracks the number of **Pairs found** (`0 / 8`) and total **Attempts** in real time.
- **Instant Restart:** Reset timers, scores, active notices, and reshuffle the deck at any moment with the **Restart** button.
- **Responsive Dark UI:** Clean dark-mode interface crafted with CSS Grid, Flexbox, and smooth card-flip transitions.

---

## 🗂️ Project Structure

```text
├── css/
│   └── style.css       # Responsive layout, dark theme, and card states
├── icon/               # Game icons and UI assets
├── js/
│   ├── data.js         # Card icons dataset
│   ├── dom.js          # DOM selectors and element factory helper
│   ├── notices.js      # Toast notifications and timeout management
│   ├── timer.js        # Countdown timer, formatting, and time penalties
│   ├── game.js         # Core game logic, state machine, and event listeners
│   └── script.js       # Application entry point
└── index.html          # Semantic HTML5 markup
```

---

## 🛠️ Technologies Used

- **HTML5** (Semantic markup & accessibility attributes)
- **CSS3** (Custom properties, CSS Grid, fluid typography with `clamp()`, and transitions)
- **JavaScript (ES6+ Modules)** (Modular architecture, DOM manipulation, `setInterval` / `setTimeout` state management)

---

## 🚀 How to Run Locally

Because this project uses **ES6 Modules (`type="module"`)**, you need a local development server to run it (opening `index.html` directly via `file://` may trigger CORS restrictions):

1. Clone this repository:
   ```bash
   git clone https://github.com/joaoovittor/Memory-Game
   ```
2. Navigate to the project folder:
   ```bash
   cd Memory-Game
   ```
3. Open the folder in **VS Code** and launch it using the **Live Server** extension.

---

## 👨‍💻 Author

Developed by **João Vitor**
