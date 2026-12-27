# Personal Portfolio – Resume and Bio-data Website

## 1. Project Title
**Personal Portfolio – Resume and Bio-data Website**  
Developed by **Vinutha S N** (B.E. Computer Science and Engineering, PES Institute of Technology and Management, Shivamogga).

---

## 2. Aim of the Assignment
To design and develop a responsive, multi-page personal portfolio, resume, and bio-data website using **HTML5**, **CSS3**, **Vanilla JavaScript**, and **jQuery**, demonstrating clean separation of structure, presentation, and behavior without using any frontend frameworks.

---

## 3. Technologies Used
- **HTML5**: Semantic page structure across five separate pages.
- **CSS3**: Custom properties (variables), Flexbox, CSS Grid, responsive media queries, animations, and print-specific styling (`@media print`).
- **JavaScript (Vanilla)**: Resume printing (`window.print()`), back-to-top button, dynamic footer year, and email format validation.
- **jQuery (CDN)**: Mobile hamburger menu toggle, smooth scrolling, scroll-reveal animations, interactive card hover effects, and contact form validation with user feedback.
- **Google Fonts**: `Playfair Display` (headings) and `Poppins` (body text).

---

## 4. Project Folder Structure
```text
Assignment1_Resume/
│
├── index.html
├── resume.html
├── projects.html
├── biodata.html
├── contact.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── README.md
```

---

## 5. Description of Each HTML Page
1. **`index.html` (Home)**: Split-layout hero section with "VS" monogram illustration, About Me summary, Technical Skills preview, Featured Projects, Career Interests, and Footer.
2. **`resume.html` (Resume)**: Structured resume with Career Objective, Education, Technical Skills, Projects, all six Certifications, Strengths, Career Interests, and a **Download / Print Resume** button.
3. **`projects.html` (Projects)**: Dedicated project showcase featuring **EcoTrack** and **Karnataka Intelligent Query Engine** with inline SVG illustrations, technologies used, and key features.
4. **`biodata.html` (Bio-Data)**: Traditional yet modern two-column bio-data layout with personal details, editable placeholders, Career Objective, and Declaration.
5. **`contact.html` (Contact)**: GitHub and LinkedIn links alongside a frontend demonstration contact form with jQuery validation and friendly success feedback.

---

## 6. Main Features
- Consistent, sticky navigation bar with active-page highlighting and responsive mobile hamburger menu.
- Soft Luxury theme (Cream `#F7F1E8`, Brown `#6B422F` / `#3E2A20`, Baby Blue `#B7DDF2`).
- Print-ready Resume page that hides navigation, footer, and decorative elements when printing.
- Client-side form validation with clear error messages and form reset on valid submission.
- Fully responsive layout for desktop, laptop, tablet, and mobile screens.

---

## 7. How to Run Locally
1. Download or clone the `Assignment1_Resume` folder.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox), **or**
3. Use VS Code with the **Live Server** extension: right-click `index.html` and select **Open with Live Server**.

---

## 8. How to Host Using GitHub Pages
1. Create a new repository on GitHub (e.g., `Assignment1_Resume`).
2. Push all project files (`index.html`, `resume.html`, `projects.html`, `biodata.html`, `contact.html`, `css/`, `js/`, `README.md`) to the `main` branch.
3. Go to **Repository Settings → Pages**.
4. Under **Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your website will be live at `https://<your-username>.github.io/<repository-name>/`.
