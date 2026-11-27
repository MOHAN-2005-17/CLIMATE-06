# CLIMATE-06 — Satellite Road Network Monitoring

**CLIMATE-06: Satellite Imagery Road Network Extraction & New-Road Change Detection System**

> Final-Year B.Tech Project | Frontend Demonstration Website

---

## ⚠ Important Notice

This is a **frontend demonstration website** with **illustrative data only**.

- All road detection data is generated for demonstration purposes
- T1/T2 comparison panels use locally generated SVG illustrations for each study area, not satellite acquisitions
- Confidence scores and metrics are illustrative, not actual ML model outputs
- Reference benchmarks in the Reports page are from the project poster
- Map tiles use OpenStreetMap (street) and Esri World Imagery (satellite)
- No backend, account, or dataset download is required

---

## Quick Start

```bash
cd climate-06
npm install
npm run dev
```

Then open **http://localhost:5173** in Google Chrome or another modern browser.

---

## Features

- 🗺️ **Full-screen interactive map** (Leaflet + OpenStreetMap/Esri)
- 🛣️ **GeoJSON road network visualization** (green = existing, red = new)
- 📍 **8 predefined study areas** (Guntur, Vijayawada, Hyderabad, Bengaluru)
- 🔴🟡🟢 **Road change status** (New Road / Possible Change / No Change)
- 🛰️ **T1/T2 comparison** using matching, locally generated illustrative study-area views with a slider and road overlays
- 📊 **Charts** (monthly alerts, confidence distribution, performance radar)
- 🔔 **Alerts panel** with filtering
- 📥 **GeoJSON downloads** (road networks, changes, locations)
- 📄 **Reports page** with benchmark metrics

---

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Project intro and overview |
| Live Map | `/map` | Interactive map with markers |
| Dataset Explorer | `/dataset` | Browse all study areas |
| Temporal Comparison | `/comparison` | T1 vs T2 side-by-side |
| Road Analysis | `/analysis` | Charts and metrics |
| Alerts | `/alerts` | Road change alerts |
| Reports | `/reports` | Downloads and evaluation |

---

## Tech Stack

- **React 18** + **Vite** — Frontend framework
- **Tailwind CSS** — Styling
- **React Leaflet** — Interactive map
- **Recharts** — Charts and graphs
- **Lucide React** — Icons
- **React Router** — Navigation
- **GeoJSON** — Road data format

---

## Study Areas

| Area | State | Status | Confidence |
|------|-------|--------|------------|
| Guntur Urban Expansion Zone | AP | 🔴 New Road | 87.3% |
| Vijayawada Ring Road Extension | AP | 🔴 New Road | 91.5% |
| Hyderabad HITEC City Corridor | Telangana | 🟡 Possible | 74.1% |
| Hyderabad Outer Ring Road | Telangana | 🟢 No Change | 96.3% |
| Bengaluru Electronic City Phase III | Karnataka | 🔴 New Road | 83.7% |
| Bengaluru Whitefield Tech Corridor | Karnataka | 🟢 No Change | 94.8% |
| Guntur-Mangalagiri Highway Bypass | AP | 🔴 New Road | 89.2% |
| Vijayawada-Amaravati Access Road | AP | 🟡 Possible | 68.5% |

---

*CLIMATE-06 B.Tech Final Year Project*
