# Toruk Macto · Unmapped Solukhumbu Expedition

One-page, multi-tab rider recruitment site (React + Tailwind CSS + Lucide).

## Edit content
- **`src/config.js`**: photos (hero, host, milestones, gallery), contact email, Instagram/YouTube links, payment QRs, Google Sheet connection.
- **`src/data.js`**: route waypoints, day-by-day itinerary, fees, gear checklist, form options.
- Your own photos: drop them in `public/images/` and use `"images/your-file.jpg"` in `src/config.js`.

## Run and build
```bash
npm install
npm run dev      # local preview
npm run build    # static site in dist/
```
The `dist/` folder is the full website; upload it to any static host (GitHub Pages, Netlify, etc.).
