# ⚔️ Arena7 — Interactive Chess & Indoor Games Strategy Repository

> A lightweight, framework-free single-page web application that dynamically parses and renders game openings, tactics, and strategies directly from an XML data source using client-side JavaScript.

---

## 📌 Project Overview

**Arena7** is an interactive strategy knowledgebase covering a range of indoor sports and tactical board games (Chess, Table Tennis, Carrom, 8-Ball Pool, and Scrabble). The application demonstrates the core principles of client-side web development and asynchronous data ingestion by decoupling the data tier (`data.xml`), semantic document structure (`index.html`), modern glassmorphic presentation (`styles.css`), and dynamic client logic (`script.js`).

---

## ✨ Features

- **Asynchronous XML Data Engine**: Dynamically fetches and deserializes `data.xml` using `XMLHttpRequest` with automatic `DOMParser` fallback and `<parsererror>` detection.
- **Real-Time Interactive Search**: Filter game strategies instantaneously by name, move notation, or tactical descriptions.
- **Game Category Tabs**: Filter strategies across specific games (Chess, Table Tennis, Carrom, Pool, Scrabble) or view all simultaneously.
- **Interactive Detail Modals**: Click any strategy card or use keyboard navigation (`Enter` / `Space`) to open an in-depth view with tactical principles and full move notation.
- **Responsive Dark-Mode Aesthetic**: Styled with modern CSS Grid, Flexbox, glowing backdrop orbs, glassmorphism, and color-coded difficulty badges (_Beginner_, _Intermediate_, _Advanced_).
- **Error & Loading States**: Comprehensive visual feedback for network latency, parse failures, and empty query results.
- **Zero External Dependencies**: Built strictly with standard web technologies (No React, jQuery, or CSS frameworks).

---

## 🛠️ Technology Stack

| Layer            | Technology                           | Purpose                                                                                             |
| :--------------- | :----------------------------------- | :-------------------------------------------------------------------------------------------------- |
| **Data Storage** | **XML** (`data.xml`)                 | Structured, hierarchical storage of game strategies, notations, and metadata.                       |
| **Structure**    | **HTML5** (`index.html`)             | Semantic, accessible layout utilizing `<header>`, `<main>`, `<section>`, and `<dialog>` structures. |
| **Presentation** | **CSS3** (`styles.css`)              | Custom dark theme, CSS variables, CSS grid/flexbox, backdrop filters, and micro-interactions.       |
| **Behavior**     | **Vanilla JavaScript** (`script.js`) | Asynchronous HTTP requests, XML DOM traversal, DOM manipulation, search & filter pipelines.         |

---

## 📂 Project Structure

```plaintext
bu-clg-assignment/
├── data.xml          # XML database storing indoor game tactics & metadata
├── index.html        # Main semantic single-page layout
├── styles.css        # Modern glassmorphic responsive stylesheet
├── script.js         # Client-side XML parser & DOM rendering engine
└── README.md         # Project overview and setup documentation
```

---

## 🚀 How to Run Locally

Because the application makes an asynchronous `XMLHttpRequest`/`Fetch` call to `data.xml`, modern browsers enforce **CORS / Same-Origin restrictions** when opening HTML files directly via the `file://` protocol. Running the project through a local development server is recommended.

### Option 1: VS Code Live Server (Recommended)

1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click on `index.html` and select **"Open with Live Server"**.

### Option 2: Python HTTP Server

Run one of the following commands in your project root directory:

```bash
# For Python 3.x
python -m http.server 3000
```

Then navigate to `http://localhost:3000` in your web browser.

### Option 3: Node.js `npx serve`

```bash
npx serve .
```

---

## 📑 XML Data Structure

The `data.xml` file follows a structured schema:

```xml
<arena7_repository>
    <metadata>
        <title>Arena7 Indoor Games Strategy Hub</title>
        <version>1.0</version>
        <last_updated>2026-08-28</last_updated>
    </metadata>
    <strategies>
        <strategy id="strat-001">
            <game>Chess</game>
            <name>The Sicilian Defense (Najdorf Variation)</name>
            <category>Opening</category>
            <difficulty>Advanced</difficulty>
            <notation>1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6</notation>
            <description>A sharp, highly combative counter-attacking system...</description>
            <key_principle>Asymmetrical pawn structures offering Black rich counterplay...</key_principle>
            <icon>♟️</icon>
        </strategy>
    </strategies>
</arena7_repository>
```

---

## 🎓 Academic Summary

This project was built to illustrate the complete client-side data lifecycle:

1. **Request**: Asynchronously querying raw XML markup.
2. **Parsing**: Deserializing structured nodes into an in-memory XML DOM.
3. **Extraction**: Safe node traversal and attribute extraction via `getElementsByTagName`.
4. **Rendering**: Dynamic synthesis of accessible HTML DOM elements with live filtering and modal inspection.

---

## 📜 License

Academic & Educational Project — Free to use, adapt, and build upon.

---

## 🤝 Let's Connect!

If you enjoy this course, consider:

- Check out my website: **[Thanvir Assif](https://thanvirassif.com)**
- Check out my other projects on **[GitHub](https://github.com/ThanvirAssif)**
- Follow me on **[LinkedIn](https://www.linkedin.com/in/thanvir-assif-1b3435203/)**
- Subscribe to my YouTube channels:
  - [Thanvir Assif](https://www.youtube.com/@thanvirassif731)
  - [Learn With Ash - Tamil](https://www.youtube.com/@learnwithashtamil7)

- Book 1:1 guidance via **[Topmate](https://topmate.io/thanvir_assif/)**

Stay tuned for more demos, courses and tutorials!
