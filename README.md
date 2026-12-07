# Mahavir Clinic – Dr. Ajay Rathod (Official Frontend Website)

A responsive, multi-page frontend website with a live **Frontend Admin Panel** built with **React.js + Vite**, **React Router DOM**, and **Lucide React** for **MAHAVIR CLINIC – Dr. Ajay Rathod**.

> **Frontend Only**: No backend, database, authentication, or appointment booking/scheduling functionality is included.

## Routes & Pages

- `/` — Home
- `/about` — About Us
- `/doctor` — Doctor Profile (Dr. Ajay Rathod)
- `/services` — Expertise & Services (9 services + detail modal & category filter)
- `/clinics` — Our Clinics (3 clinic locations)
- `/contact` — Contact Us (Enquiry form + 3 location cards + FAQ accordion)
- `/admin` — **Frontend Admin Panel** (Live CMS powered by `localStorage`, JSON export, and Enquiries Inbox)

## Installation & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

4. Preview production build:
   ```bash
   npm run preview
   ```

## Updating Content

- **In the browser**: Open `/admin` (linked from the top bar and footer) to edit clinic locations, toggle verified phone numbers, manage services, update doctor/About copy, review locally submitted enquiries, or download a `.json` backup.
- **In source files (`src/data/`)**: Update [doctorData.js](file:///d:/mahavir%20clinic/src/data/doctorData.js), [servicesData.js](file:///d:/mahavir%20clinic/src/data/servicesData.js), [clinicsData.js](file:///d:/mahavir%20clinic/src/data/clinicsData.js), or [websiteData.js](file:///d:/mahavir%20clinic/src/data/websiteData.js) for permanent code defaults.
