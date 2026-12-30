# Resumely

Resumely is a resume review app. Upload a resume, optionally add a job description, and get feedback about role fit, keywords, structure, and ways to make your experience clearer.

Resume text is extracted in the browser. The app sends that text and the job description, if provided, to Google Gemini to generate the report.

## What it does

- Accepts PDF, DOCX, and TXT resumes up to 10 MB.
- Extracts text from the selected file in the browser.
- Lets you add a job description to make the feedback more specific to a role.
- Uses Gemini to suggest a role, give an overall score and score breakdown, and list issues and recommendations.
- Shows matched and missing keywords when the report includes them.
- Caches completed reports in browser storage so the same resume and job description can be opened again without another request.
- Includes a score guide on the home page to explain the kinds of signals the report looks at.

## Run it locally

You’ll need Node.js and npm installed. To run resume analysis, you’ll also need a Gemini API key.

```bash
npm install
```

Create a `.env.local` file in the project folder and add your key:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key
```

Then start the app:

```bash
npm run dev
```

Open the local address printed by Vite. Keep `.env.local` out of Git. This app makes Gemini requests directly from the browser, so the key is included in the client app; a public deployment should move API requests behind a server instead of using a personal key in the browser.

## Built with

- React
- React Router
- Vite
- Tailwind CSS
- Google Gemini API
- `pdfjs-dist` for PDF text extraction
- Mammoth for DOCX text extraction

## Project layout

```text
src/
  components/          Upload form, report, navigation, and page sections
  lib/atsEngine.js     File text extraction and Gemini analysis flow
  pages/Home.jsx       Home page composition
  App.jsx              App routes
  main.jsx             React entry point
```

The project gave me a chance to work with file uploads, async requests, loading and error states, and displaying structured results from an AI response.
