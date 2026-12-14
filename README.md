# 3D Developer Portfolio

Next.js 14 (App Router), TypeScript, Tailwind, React Three Fiber, Drei, Framer Motion.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

- Personal info, skills, projects and timeline: `lib/data.ts`
- 3D scenes: `components/three/` (lazy-loaded, reduced particle count on mobile)
- Contact form: `app/api/contact/route.ts` (logs by default; set `CONTACT_WEBHOOK_URL` or add an email provider)
