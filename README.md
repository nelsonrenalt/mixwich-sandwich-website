# 🥪 MIxWich — Responsive Sandwich Brand Website

A responsive, multi-page **company profile website** for **MIxWich**, a (fictional) fast-growing Indonesian sandwich brand known for fresh, fully customisable sandwiches. The project covers the full flow from a **Figma prototype** to a hand-coded website in **HTML, CSS, and vanilla JavaScript**, with mobile-first responsiveness and real-time form validation.

> Practicum project — **Human and Computer Interaction (COMP6800001)**, BINUS University, Even Semester 2025/2026. Individual project.

🌐 **[Live demo](https://nelsonrenalt.github.io/mixwich-sandwich-website/)** · 🎨 **[Figma prototype file](design/MixWich-Prototype.fig)** · 📄 **[Project documentation (DOCX)](docs/Dokumentasi.docx)**

---

## 📄 Pages

| Page | File | Content |
|------|------|---------|
| **Home** | `index.html` | Hero section with the slogan *"Fresh Sandwich Everyday"* and a *See Menu* call-to-action, **Best Seller** cards (Smoked Beef Melt, Chicken Teriyaki, Tuna Crunch), and an **About MIxWich** section with brand values and key stats. |
| **Menu** | `menu.html` | Product catalogue of 9 sandwiches — from Hot Smoked Beef Melt and Cheese Lava to Banh Mi and Katsu Sando — each as a card with image, name, description, and price. |
| **Register** | `register.html` | Account sign-up form with text, password, dropdown, checkbox, and button inputs, validated live with JavaScript. |
| **Events** | `events.html` | Promotions and events — Buy 1 Get 1 Weekend, Student Lunch Festival, Eating Challenge, Grand Opening Lampung, Midnight Sandwich Promo, Member Day. |
| **Location** | `location.html` | Branch directory: Jakarta (Sudirman), Surabaya (Gubeng), Denpasar (Renon), Jember (Kertanegara), and Lampung (Bumi Waras). |

Every page shares a consistent **header, navigation bar (with active-page highlight), content area, and footer**.

---

## ✨ Highlights

### 📱 Responsive design
- `<meta name="viewport">` plus a `@media screen and (max-width: 768px)` breakpoint that restacks layouts for phones.
- Layouts built with **CSS Grid** (3-column product/event cards) and **Flexbox** (header, hero, footer), collapsing to a single column on mobile.
- Smooth **hover transitions** on cards, buttons, and navigation links.

### ✅ Real-time form validation (vanilla JS, no regex, no libraries)
Each field is checked **as the user types**, turning green/red with an inline error message:

| Field | Rule |
|-------|------|
| Name | At least 3 characters |
| Phone | Digits only, at least 10 digits |
| Email | Must contain `@` and `.` |
| Password | ≥ 8 characters with uppercase, lowercase, number **and** symbol |
| Favourite sandwich | A product must be selected |
| Address | At least 10 characters |
| Terms & Conditions | Checkbox must be ticked |

On submit, the script re-triggers every validator, blocks submission if anything is invalid, and on success shows *"Registration Successful!"* and resets the form and all visual states.

### 🎨 Design first
The site was designed in **Figma** before any code was written. Per the brief, the prototype is intentionally **different** from the final website while keeping the same theme, which shows how a design can be explored and iterated before implementation.

---

## 🛠️ Tech Stack

`HTML5` · `CSS3` (Flexbox, Grid, Media Queries, Transitions) · `JavaScript` (DOM events, form validation) · `Figma` · VS Code

## 🚀 Run Locally

No build step needed:

```bash
git clone https://github.com/nelsonrenalt/mixwich-sandwich-website.git
cd mixwich-sandwich-website
# open index.html in your browser, or serve it:
python -m http.server 8000   # then visit http://localhost:8000
```

---

## 📁 Project Structure

```
mixwich-sandwich-website/
├── index.html          # Home page
├── menu.html           # Menu catalogue
├── register.html       # Account registration form
├── events.html         # Events & promotions
├── location.html       # Store locations
├── style.css           # All styles + responsive breakpoint
├── script.js           # Real-time form validation
├── assets/
│   ├── Menu/           # Product images
│   ├── Event/          # Event banners
│   └── Store/          # Branch photos
├── design/
│   └── MixWich-Prototype.fig   # Figma prototype (import into Figma)
└── docs/
    └── Dokumentasi.docx        # Page-by-page explanation + asset references
```

## 🖼️ Asset Credits

All product, event, and store images were **AI-generated with Google Gemini** for this project (see the [documentation](docs/Dokumentasi.docx)). Layout inspiration: Subway Indonesia's website. MIxWich is a fictional brand created for the course case study.

## 📚 What I Learned

- Turning a client brief into a **prototype → implementation** workflow
- Building **responsive layouts** with Grid, Flexbox, and media queries
- Writing **accessible, user-friendly form validation** with immediate visual feedback
- Keeping visual **consistency** (colour, spacing, components) across a multi-page site

---

## 👤 Author

**Nelson Renalt Handoko** — Computer Science student, BINUS University
