# Alexandria National University Student Union – Static Site

Modern, fully responsive, **frontend‑only** website for:

> اتحاد طلاب جامعة الإسكندرية الأهلية  
> Alexandria National University Student Union

## Tech Stack

- **HTML**
- **CSS**
- **Vanilla JavaScript**
- Optional CDN libraries:
  - Font Awesome for icons

No backend, frameworks, or build tools are required. The site works as a **static site** and can be opened directly via `index.html`.

## Structure

```text
student-union-site/
  index.html
  css/
    style.css
  js/
    script.js
  assets/
    images/
    data/
      facebook_gallery.json
      site_images.json
  icons/         (optional)
```

## Features

- **Single‑page layout** with anchor navigation:
  - Home (hero, statistics, announcements, events preview)
  - About Union (overview, vision, mission, structure, board members)
  - Activities / Clubs
  - Sports Teams
  - Events (full searchable/filterable list)
  - Gallery with lightbox
  - Student Services (validated digital forms)
  - Contact (form + info + map placeholder + social icons)
- **Language system**
  - Arabic (default, RTL) and English (LTR)
  - All text stored in a single `translations` object in `script.js`
  - Language switcher in navbar (`<select>`)
  - Direction (`dir`), `lang` attribute, text, and placeholders updated via JS
  - Choice persisted in `localStorage`
- **Theme**
  - Light / Dark mode toggle in navbar
  - Theme persisted in `localStorage`
- **UI & UX**
  - Sticky navbar with scroll shadow
  - Scroll progress bar
  - Back‑to‑top button
  - Smooth reveal animations using `IntersectionObserver`
  - Animated statistics counters
  - Hover animations on cards and gallery items
  - Responsive grid layouts for all sections
- **Events page section**
  - Search by name/type
  - Filter by category (academic, cultural, sports, community)
  - “Register” buttons that pre‑fill the event name in the event registration form
- **Gallery**
  - CSS grid + hover effect
  - Lightbox overlay on click
- **Forms**
  - Activity registration
  - Complaint
  - Suggestion
  - Event registration
  - Contact form
  - Basic client‑side validation with localized messages

## AI Chatbot (Groq API)

The site includes a floating **AI chatbot** styled similar to ChatGPT:

- Floating button (bottom corner) that opens a chat window
- Message bubbles for user and assistant
- Scrollable history
- Loading animation (three bouncing dots)
- Send via **Enter** (Shift+Enter for newline)

The chatbot connects directly to **Groq**:

- Endpoint: `https://api.groq.com/openai/v1/chat/completions`
- Model: `openai/gpt-oss-120b`

### Configure the Groq API Key

In `script.js`:

```js
const GROQ_API_KEY = "YOUR_GROQ_API_KEY_HERE"; // replace locally only
```

Replace the placeholder with your real key **locally only** (do not commit it to a public repo).  
If the key is missing, the chatbot will show a friendly localized warning instead of failing.

The chatbot is instructed (via system prompt) to act as a **university student assistant** and answer questions only about:

- Activities & clubs
- Events
- Sports teams
- Student services

## Running Locally

1. Copy the `student-union-site` folder.
2. Open `index.html` directly in your browser (double‑click or “Open with…”).
3. (Optional) For best results with the Groq API in some browsers, serve via a simple local server:

```bash
cd student-union-site
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploying on GitHub Pages

1. Create a new GitHub repository.
2. Put the contents of `student-union-site/` at the repo root.
3. Commit and push.
4. In GitHub:
   - Go to **Settings → Pages**
   - Select source: **Deploy from a branch**
   - Choose branch (e.g. `main`) and folder `/root`
5. After deployment, your site will be live at the GitHub Pages URL.

