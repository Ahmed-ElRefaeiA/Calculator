
# 🧮 Calculator

A clean, modern calculator that runs in your browser. It has a frosted-glass dark design and works with both **mouse/touch** and your **keyboard**. It is built with HTML, Tailwind CSS and vanilla JavaScript, with no frameworks and no build step.

**[🚀 Live Demo](https://ahmed-elrefaeia.github.io/Calculator/)**

<p align="center">
  <img width="420" height="570" alt="screenshot" src="https://github.com/user-attachments/assets/9305f5f8-8810-4422-a90b-c71ddce60405" />
</p>

---

## ✨ Features

- **Basic operations:** addition, subtraction, multiplication and division
- **Correct order of operations:** `2 + 3 × 4` gives `14`
- **Chained calculations:** keep going after `=`, for example `8 + 2 =` then `× 3 =` gives `30`
- **Extra keys:** AC (clear all), DEL (delete last digit), % (percent) and ± (change sign)
- **Decimals:** `0.1 + 0.2` correctly shows `0.3`
- **Expression history line:** the calculation you are building is shown above the result
- **Error handling:** dividing by zero shows `Error`, and the next key press starts fresh
- **Keyboard support:** type numbers and operators directly
- **Responsive design:** works on phones, tablets and desktops
- **Accessible:** labeled buttons, a live-updating display and visible keyboard focus

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :-: | --- |
| `0` – `9` | Enter a digit |
| `.` | Decimal point |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last digit |
| `Esc` | Clear everything |
| `%` | Percent |

## 🛠️ Built With

- **HTML5:** structure and accessible buttons
- **[Tailwind CSS](https://tailwindcss.com/):** styling through the Play CDN, with reusable button classes
- **JavaScript (vanilla):** calculator logic, event handling and keyboard support
- **[Inter](https://fonts.google.com/specimen/Inter):** font from Google Fonts

## 📁 Project Structure

```text
Calculator/
├── index.html       # Layout, keypad and Tailwind styles
└── calculator.js    # Calculator logic and keyboard support
```

## 🚀 Getting Started

No installation or build step is needed.

```bash
# 1. Clone the repository
git clone https://github.com/Ahmed-ElRefaeiA/Calculator.git

# 2. Go into the project folder
cd Calculator

# 3. Open index.html in your browser
```

> 🌐 An internet connection is needed the first time, because Tailwind and the Inter font are loaded from CDNs.

## 🤝 Contributing

Suggestions and improvements are welcome. Feel free to open an issue or submit a pull request.

## 👤 Author

**Ahmed ElRefaei**

- GitHub: [@Ahmed-ElRefaeiA](https://github.com/Ahmed-ElRefaeiA)

---

⭐ If you like this project, consider giving it a star!
