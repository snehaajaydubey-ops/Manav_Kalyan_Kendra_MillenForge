# Manav Kalyan Kendra – Hospital Website & Management System

Developed by **MillenForge** for **Manav Kalyan Kendra**, Dahisar East, S.V. Road, Mumbai, Maharashtra, India.

## Project Structure

- `frontend/` — React + Vite + TypeScript + Tailwind CSS + shadcn/ui + Lucide icons (Phase 1 Public Website complete)
- `backend/` — Laravel + PHP REST API + MySQL (Upcoming in Phase 2+)

## Current Status: Phase 1 (Public Website & Design System)

Phase 1 includes:
- Reusable healthcare design system (Medical Blue primary, Teal secondary, white & light-grey surfaces)
- Responsive navigation with top utility bar, dropdown menus, mobile drawer, and Portal Access preview modal
- All 14 required public pages (`/`, `/about`, `/trustees`, `/departments`, `/doctors`, `/medical-services`, `/diagnostics`, `/health-packages`, `/health-camps`, `/gallery`, `/contact`, `/faq`, `/privacy-policy`, `/terms`) plus `/book-appointment` workflow preview
- Google Maps embed for Dahisar East, S.V. Road, Mumbai
- Explicit placeholder/verification notices wherever official hospital data (trustees, doctor schedules/fees, phone/email, 8-day reconsultation confirmation) is pending admin entry

## Running the Frontend Locally

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### Verification Commands

```bash
cd frontend
npm run lint
npm run build
npm test
```

## Prerequisites for Phase 2 (Laravel Backend & MySQL)

- PHP `>= 8.3`
- Composer `>= 2.x`
- MySQL `>= 8.0`
