<div align="center">

# Study Compass — Frontend

React client application for the Study Compass study habit analysis platform.

</div>

## Tech Stack

| Technology                 | Purpose                   | Version  |
| -------------------------- | ------------------------- | -------- |
| React                      | UI library                | 18.3.1   |
| React Router DOM           | Client-side routing       | 6.27.0   |
| Tailwind CSS               | Utility-first styling     | 3.4.14   |
| Framer Motion              | Animations & transitions  | 11.11.10 |
| Chart.js / react-chartjs-2 | Progress dashboard charts | 4.4.7    |
| Lucide React               | Icon set                  | 0.454.0  |
| Vite                       | Build tool & dev server   | 8.1.3    |

## Installation

1. Navigate into the frontend directory

```bash
   cd frontend
```

2. Install dependencies

```bash
   npm install
```

3. Start the development server

```bash
   npm run dev
```

4. Open your browser and go to the local URL shown in the terminal (usually `http://localhost:5173`)

> **Note:** This frontend expects the backend to be running locally at `http://127.0.0.1:5000`.
> Make sure the [backend](../backend/README.md) is running before using the app.

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── AnalyzerPage.jsx
│   │   ├── AssessmentPage.jsx
│   │   ├── RecommendationPage.jsx
│   │   ├── ReportPage.jsx
│   │   └── DevelopmentPage.jsx
│   ├── components/
│   │   ├── analyzer/
│   │   ├── report/
│   │   ├── development/
│   │   ├── landing/
│   │   ├── common/
│   │   └── assets/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## License

This project is licensed under the [MIT License](../LICENSE).