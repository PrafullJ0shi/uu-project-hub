<p align="center">
  <a href="https://prafullj0shi.github.io/uu-project-hub/"><img src="assets/img/banner.png" alt="UU Project Hub: student projects, built properly and explained" width="100%"></a>
</p>

<p align="center">
  <a href="https://github.com/PrafullJ0shi/uu-project-hub/actions/workflows/pages/pages-build-deployment"><img alt="GitHub Pages deployment" src="https://github.com/PrafullJ0shi/uu-project-hub/actions/workflows/pages/pages-build-deployment/badge.svg"></a>
  <a href="https://prafullj0shi.github.io/uu-project-hub/"><img alt="Live site" src="https://img.shields.io/badge/live-prafullj0shi.github.io-2B40B0"></a>
  <img alt="No build step: HTML, CSS and vanilla JS" src="https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20vanilla%20JS-1B1B1F">
  <img alt="Form via FormSubmit" src="https://img.shields.io/badge/form-FormSubmit-1B1B1F">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-1B1B1F"></a>
</p>

**Live site: https://prafullj0shi.github.io/uu-project-hub/**

UU Project Hub is a small, student-run service that builds college projects and the documents
that go with them. It takes a limited number of projects each month. This repository is the
website: a single static page with a request form that emails every submission.

## Services

| | Service | Usual stack |
|---|---|---|
| 01 | App development | Flutter and Dart, Kotlin, Java, Firebase or SQLite |
| 02 | Web development | HTML, CSS, JavaScript, React, Node and Express, PHP, MySQL |
| 03 | Programming projects | C, C++, Java, Python, SQL |
| 04 | Synopsis, PPT and documentation | Word or Google Docs, PowerPoint or Google Slides, draw.io |

Every project is quoted after the request is read. There is no fixed price list.

## How the request form works

The form posts to [FormSubmit](https://formsubmit.co) with `fetch`, so the site needs no
server or database.

- **Required:** name, phone or WhatsApp, email, college and course, service, project description.
- **Optional:** project title, languages and tech (multi-select, with an "Other" box),
  deadline, budget range.
- Each submission arrives by email as a table (`_template: table`), with a subject line naming
  the service and the sender, and `_replyto` set to the sender's email so a reply goes
  straight back to them. A hidden honeypot field filters simple bots.
- Validation runs in the browser before sending: phone numbers need 10 to 15 digits, emails
  must be well formed, and the deadline cannot be in the past.

The endpoint is set at the top of [`js/form.js`](js/form.js). FormSubmit asks the
inbox owner to confirm the address once, on the first submission, before it forwards anything.

## Project layout

```
index.html            the whole site
css/tokens.css        colour, type, space and motion tokens from DESIGN.md
css/style.css         layout, form and responsive rules
css/motion.css        3D tilt, write-on, scroll reveals (honours reduced motion)
js/form.js            validation and the FormSubmit request
js/effects.js         pointer tilt, magnetic buttons, write-on and reveals
assets/hand/          handwritten notes and signature (SVG)
assets/img/           banner, social preview, favicon
diagrams/process.html the process diagram as a standalone figure
DESIGN.md             design decisions, written before the code
```

## Motion

The page uses CSS 3D and a little JavaScript for a hero and service-row tilt,
handwriting that writes itself, scroll-triggered reveals, a magnetic send
button, and a staged process diagram. All of it is transform and opacity only,
and it turns off when `prefers-reduced-motion` is set, or on a touch screen.

## Hugging Face Space

The same static site is ready to publish as a Hugging Face Space (`sdk: static`).
The Space cannot be created from this box yet, because no Hugging Face token is
logged in. Once a token is available (as a secret named `HF_TOKEN`), the Space
will be published as `PrafullJ0shi/uu-project-hub` if that is the Hugging Face
username, and the live Space link will be added here.

FormSubmit activation is per domain. The GitHub Pages form and the Space form
each need their own "Activate Form" click in the inbox.

## Design

One accent colour (ballpoint blue `#2B40B0`), two typefaces (Fraunces and IBM Plex Sans), and a
fixed type and spacing scale. The margin notes and the signature are real handwriting rendered
with [Ductus](https://github.com/PrafullJ0shi/ductus) and saved as SVG. Details are in
[DESIGN.md](DESIGN.md).

## Run locally

```bash
git clone https://github.com/PrafullJ0shi/uu-project-hub
cd uu-project-hub
python3 -m http.server 8000   # then open http://localhost:8000
```

Pushing to `main` deploys to GitHub Pages (served from the root of `main`).

## Contact

Email [prafulljoshi92@gmail.com](mailto:prafulljoshi92@gmail.com), or use the
[request form](https://prafullj0shi.github.io/uu-project-hub/#request).

## License

Code is MIT licensed. The handwriting images in `assets/hand/` are part of the brand and are not
for reuse.
