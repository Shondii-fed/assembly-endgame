# Assembly Endgame App

A word-guessing game inspired by Hangman, themed around assembly terms. Built with **Vite + React + TypeScript + TailwindCSS**.

Players attempt to guess the hidden word by selecting letters. Correct guesses reveal letters in the word, while incorrect guesses bring the player closer to losing. The game includes a farewell message that appears at the end to announce whether the player won or lost.

---

## 🎮 Features
- Interactive on-screen keyboard with visual feedback:
  - Correct letters turn **green** with white text.
  - Incorrect letters turn **red** with white text.
  - Default keys are **yellow** with black text.
- Always-visible status area for win/loss/farewell messages.
- Smooth game flow for starting and replaying rounds.
- Responsive UI built with TailwindCSS.
- Built with modern React + TypeScript for maintainability.

---

## 🚀 Tech Stack
- [Vite](https://vitejs.dev/) – fast build tool
- [React](https://react.dev/) – UI framework
- [TypeScript](https://www.typescriptlang.org/) – type safety
- [Tailwind CSS](https://tailwindcss.com/) – styling

---

## 📦 Installation & Setup

Clone the repository and install dependencies:

```bash
git clone https://github.com/shondii-fed/assembly-endgame-app.git
cd assembly-endgame-app
npm install
npm run dev
npm run build
npm run preview

Screenshots:
    [Assembly Endgame initial state screen.]
    (src/images/Screenshot%202025-08-22%20010335.png)
    
    [Assembly Endgame gameplay screen with the word partially revealed. The status area is visible at the top, and the keyboard shows correct guesses in green, incorrect in red, and unused in yellow.]
    (src/images/Screenshot%202025-08-22%20010458.png)
    
    [Assembly Endgame win screen with the word fully revealed. The message congratulates the player for winning while confetti rans down. ]
    (src/images/Screenshot%202025-08-22%20010522.png)
    
    [Assembly Endgame win screen with the word fully revealed. The message shows Game Over resulting in a loss revealing the letters not guessed in red.]
    (src/images/Screenshot%202025-08-22%20010629.png)

Netlify Deployment Link - 

This project was originally created in Scrimba while I was going through the Front End Developer Career Path. I refactored it in TypeScript and Tailwind CSS.