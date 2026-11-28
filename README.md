# Job Tracker

A simple, clean web app for keeping track of job and internship applications in one place. Add an application, update its status as things progress, and filter your list to see what needs attention.

**Live demo:** [job-tracker-eta-coral.vercel.app](https://job-tracker-eta-coral.vercel.app/)

<!-- Add a screenshot: save it as screenshot.png in the repo root, then uncomment the next line -->
<!-- ![Job Tracker screenshot](screenshot.png) -->

## Features

- **Add applications** with company, role, date applied, and an optional link to the job posting
- **Track status** for each application: Applied, Waitlist, Interview, Offer, or Rejected
- **Filter by status** to focus on, for example, only your interviews
- **Delete** applications you no longer want to track
- **Saved automatically** in your browser, so your list is still there when you come back
- **Responsive layout** that works on desktop and mobile

## Tech Stack

- [React 19](https://react.dev/) with hooks (`useState`, `useEffect`)
- [Vite](https://vite.dev/) for development and builds
- Plain CSS for styling
- [Oxlint](https://oxc.rs/) for linting
- Deployed on [Vercel](https://vercel.com/)

## How It Works

Application data is stored in the browser's `localStorage`, so no account or backend is needed. Each visitor sees only their own list, and clearing browser data will remove it.

## Getting Started

Make sure you have [Node.js](https://nodejs.org/) installed, then:

```bash
# Clone the repository
git clone https://github.com/agakhal/Job-Tracker.git
cd Job-Tracker

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run build`   | Create a production build in `dist`|
| `npm run preview` | Preview the production build       |
| `npm run lint`    | Run Oxlint                         |

## Project Structure

```
Job-Tracker/
├── public/          # Static assets
├── src/
│   ├── App.jsx      # Main component: form, filter, and job list
│   ├── App.css      # Component styles
│   ├── index.css    # Global styles
│   └── main.jsx     # App entry point
├── index.html
├── package.json
└── vite.config.js
```

## Future Improvements

- Edit existing applications
- Notes field for contacts, interview details, and follow-ups
- Search and sorting (by date or company)
- Summary stats (total applied, interviews, offers)
- Export to CSV
- Sync across devices with a backend and user accounts

## Author

**Aavleen Gakhal**
- GitHub: [@agakhal](https://github.com/agakhal)
- LinkedIn: [aavleen-gakhal](https://www.linkedin.com/in/aavleen-gakhal/)