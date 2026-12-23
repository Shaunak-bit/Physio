# Bramwell Physiotherapy & Rehabilitation

A responsive three-page website for a physiotherapy and rehabilitation centre, built as a frontend development assignment.

**Live site:** https://physio-albm-bay.vercel.app/

> Bramwell is a fictional clinic. Names, reviews, figures and contact details are samples.

## Pages

- **Home:** hero, introduction, services, treatment approach, physiotherapists, testimonials, facilities and contact details
- **About:** story, mission and vision, treatment methods, physiotherapist profiles and reasons to choose the clinic
- **Contact:** validated enquiry and appointment form, clinic details, social links and common questions

## Features

- Layouts for desktop, tablet and mobile, with a mobile menu
- Client-side routing between pages
- "Book appointment" buttons preselect the appointment option on the form
- Form validation with inline error messages
- Reusable components, with site content and theme kept in separate files

The contact form is a demo. It validates input but does not send or store anything.

## Tech stack

- React 18 and JavaScript (ES6+)
- Vite
- React Router
- Inline CSS with style objects
- Lucide React and React Icons
- Deployed on Vercel

## Run locally

You need Node.js and npm.

```bash
git clone https://github.com/Shaunak-bit/Physio.git
cd Physio/frontend
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

To create a production build:

```bash
npm run build
```

## Folder structure

```text
frontend/src
├── assets/        images
├── components/    reusable UI components
├── data/          site content
├── hooks/         useHover and useMediaQuery
├── pages/         Home, About and Contact
├── styles/        theme values
├── App.jsx        routes
└── main.jsx       entry point
```

