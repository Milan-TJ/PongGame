# PongGame

A simple, browser-based Pong game built with HTML, CSS, and JavaScript.

---

## 🎮 Features

- Two-player gameplay (left & right paddles)  
- Ball movement with basic collision detection  
- Score tracking  
- Responsive to keyboard input  
- Lightweight and easy to understand codebase  

---

## 🧱 Technologies & Architecture

| Technology | Role |
|------------|------|
| HTML        | Structure of the game canvas and UI elements |
| CSS         | Styling the paddles, ball, and overall layout |
| JavaScript   | Game logic: movement, collisions, scoring, input handling |

The JavaScript logic is contained in **game.js**, with minimal dependencies so it’s easy to extend or tweak.

---

## 🚀 How to Run

1. Clone this repo:

   ```bash
   git clone https://github.com/Milan-TJ/PongGame.git
   ```

2. Navigate into the folder:

   ```bash
   cd PongGame
   ```

3. Open **index.html** in your favorite browser (double-click or via command line):

   ```bash
   open index.html
   ```

   Or host it locally via a simple HTTP server (optional):

   ```bash
   # using Python 3.x
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000` in your browser.

---

## 🎯 Controls

- **W / S** keys — Move left paddle up / down  
- **Arrow Up / Arrow Down** — Move right paddle up / down  

You can customize these keys in `game.js` if you prefer.

---

## 🛠️ Customization & Extension Ideas

Here are a few ways you can evolve this project:

- Add sound effects for paddle hits, scoring, and game over  
- Introduce different difficulty levels (ball speed, paddle size)  
- Create an AI opponent for one-player mode  
- Add a start screen, pause, and restart functionality  
- Display win/lose animations or messages  
- Improve graphics or add themes  

---

## 📂 File Structure

```
PongGame/
│
├── index.html
├── style.css
├── game.js
└── README.md
```

- **index.html** — main HTML page  
- **style.css** — styling rules  
- **game.js** — core game logic  

---

## 📝 Contribution

Contributions are welcome! If you find a bug or have an enhancement idea:

1. Fork the repo  
2. Create a new branch (`git checkout -b feature/my-feature`)  
3. Make your changes  
4. Commit (`git commit -m "Add X feature"`)  
5. Push (`git push origin feature/my-feature`)  
6. Open a Pull Request  

Please ensure code is clear and well-commented.

---

## 🧷 License

This project is open-source. Use it freely, modify, and share — just please give attribution.
