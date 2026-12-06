# N.V.S. Sai Deekshitha — Personal Portfolio

A clean, responsive, editorial personal portfolio built with **HTML5**, **CSS3**, and **vanilla JavaScript** (zero frameworks or build steps).

## Project Structure

```text
portfolio/
├── index.html                          # Semantic page structure & all 9 portfolio sections
├── style.css                           # Warm ivory, cream, sage, blush & charcoal design system
├── script.js                           # Navigation, reveal animations, filters, modal & validation
├── README.md                           # Local setup & customization guide
└── assets/
    ├── favicon.svg                     # Editorial monogram SVG favicon
    └── NVS_Sai_Deekshitha_Resume.pdf   # Downloadable 1-page resume PDF
```

## Running Locally

You can preview the site locally using any static file server (recommended so relative asset paths and clipboard APIs work reliably):

### Option 1: Python (built-in)
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 2: Node.js (`serve`)
```bash
npx serve .
```

### Option 3: VS Code Live Server
Open the `portfolio` folder in VS Code and click **Go Live** using the *Live Server* extension.

## Customization Guide

1. **Replace the Resume PDF**
   - Because no binary PDF file was present in the initial workspace, `assets/NVS_Sai_Deekshitha_Resume.pdf` was generated directly from your provided resume text.
   - To use your original PDF instead, replace `assets/NVS_Sai_Deekshitha_Resume.pdf` keeping the same filename (or update the `href` attributes in `index.html`).

2. **Add Specific Project Repository URLs**
   - Currently, the Projects section links to your verified GitHub profile (`https://github.com/nvssdeekshitha-hub`) without guessing repository slugs.
   - Once you want to link individual repositories (e.g., for *NearHand*, *Dog Breed Detection*, or *TerraTech*), add a `<a class="btn btn-sm btn-outline" href="..." target="_blank" rel="noopener noreferrer">GitHub</a>` button inside `.project-actions` in `index.html` and optionally in `PROJECTS` inside `script.js`.

3. **Attach Certificate Files or Verification Links**
   - Add certificate PDFs/images inside `assets/certificates/` and link them directly from the `#certifications` cards in `index.html`.

4. **Theme Colors & Typography**
   - All color tokens, spacing, and fonts are defined at the top of `style.css` under `:root`.

5. **Contact Form Backend (Optional)**
   - Right now, the contact form validates inputs client-side and opens the visitor's email client (`mailto:nvssdeekshitha@gmail.com`) or copies the formatted message to clipboard without pretending a server sent it.
   - To send messages directly from the page, connect `contactForm` in `script.js` to a form backend such as Formspree or Web3Forms.
