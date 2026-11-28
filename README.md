# TR-103 Training Portfolio

A simple, responsive portfolio for Aryan Prajapati's TR-103 training at Guru Nanak Dev Engineering College, Ludhiana. The landing page is built around the daily diary: visitors can browse all 23 entries and read each PDF in an in-page preview.

The site also presents the INS/GPS Sensor Fusion project, final report, presentation, and training certificate in one place.

## Highlights

- Daily diary as the primary landing-page content
- In-page PDF preview for every diary entry
- Responsive navigation and layouts for desktop and mobile
- Direct links to the live INS/GPS dashboard and supporting documents
- No build step or framework required

## Run locally

This is a static site. From the project folder, start any local web server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in a browser.

Using a local server is recommended because browsers can restrict PDF previews and embedded content when `index.html` is opened directly from the file system.

## Project structure

```text
.
├── index.html             # Page structure and portfolio content
├── styles.css             # Responsive visual design
├── script.js              # Diary cards, PDF dialog, and mobile navigation
├── daily-diary/           # 23 dated daily-diary PDF entries
└── Assets/                # Logos, dashboard image, report, slides, certificate
```

## Updating content

### Daily diary

Diary entries are defined in `script.js` by the `diaryEntries` and `fileDates` arrays. To add or rename an entry:

1. Add the PDF in `daily-diary/` using the existing pattern: `day-XX-YYYY-MM-DD.pdf`.
2. Add the day number, display date, title, and matching ISO date to the two arrays in the same position.
3. Keep both arrays aligned so each card opens the intended PDF.

### Portfolio documents and images

The page uses the following files for the project materials:

| Purpose | File |
| --- | --- |
| College logo | `gndeclogo.png` |
| CSIR logo | `csir-logo.png` |
| Dashboard preview | `website_preview.png` |
| Project report | `final_tr103_report.pdf` |
| Presentation | `INS_GPS_Fusion.pptx` |
| Certificate preview | `certificate.png` |
| Certificate PDF | `Certificate.pdf` |

`index.html` references these files from `Assets/`. Keep that directory name and its contents intact when publishing.

## Deployment

Upload the complete project folder to any static host, such as GitHub Pages, Netlify, or Cloudflare Pages. Keep the `daily-diary/` directory and document assets in the published output—removing them will break the preview and download links.

## Browser notes

PDF preview support depends on the visitor's browser. Each viewer includes a direct **Open PDF** link as a fallback.

## License

This portfolio and its training documents are intended for personal academic use.
