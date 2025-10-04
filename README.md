# Advanced JavaScript Calculator

A responsive, keyboard‑friendly calculator built with **HTML 5, CSS 3, and vanilla JavaScript**.  
Project brief provided by UnifiedMentor (info@unifiedmentor.com).

![screenshot](./screenshot.png)

---

## Features

| Category | Details |
|----------|---------|
| **Core Ops** | Addition, subtraction, multiplication, division (BODMAS) |
| **Extras** | Square root, keyboard input, backspace, clear |
| **Memory** | `MC`, `MR`, `M+`, `M-` |
| **UX** | Dark‑mode palette, large click‑targets, smooth hover/outline, history mini‑display |
| **Error Handling** | Division by 0, invalid expressions, √ negative numbers—all handled gracefully |
| **Code Quality** | Commented, modular functions, zero dependencies |

---

## Getting Started

1. Clone or download this repo.  
2. Open `index.html` in any modern browser.  
3. **That’s it!** No build steps, no external libs.

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0–9 .` | Insert digit/decimal |
| `+ - * /` | Operators (× and ÷ mapped) |
| `Enter` | Equals |
| `Escape` | Clear |
| `Backspace` | Delete last char |

---

## Extending

- **Percentage** – add a `%` button and map it to `operator('%')` then intercept in `evaluate()`.
- **Theme Toggle** – attach a checkbox and use CSS variables to switch palettes.
- **Unit Tests** – couple `evaluate()` with a Jest suite to cover edge cases.

Feel free to fork and enhance—pull requests welcome!

---


