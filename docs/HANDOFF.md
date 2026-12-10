# Handoff Guide — Editing Content, Swapping 3D Models & Deploying

## 1. Using Agentation (Dev Visual Feedback)
Run `pnpm dev` and open `http://localhost:3000/en`. The **Agentation** overlay is mounted automatically in development mode (`src/components/layout/AgentationDevOverlay.tsx`) and completely excluded from production builds. Click any UI element to annotate it and copy structured component context for your coding agent.

## 2. Swapping Your Blender `.glb` Models
1. Export your character from Blender as `.glb` (recommended: Draco compression, ≤ 40k triangles, textures ≤ 1K/2K).
2. Save it into `public/models/<slug>.glb`.
3. Add `glbPath: "/models/<slug>.glb"` to the matching entry in `content/projects.ts` and load it with `useGLTF` inside `src/components/three/LivingVertexSculpture.tsx`.

## 3. Updating Copy (EN & AZ)
- Edit `content/en/messages.json` and `content/az/messages.json` in lockstep.
- Update verified profile facts in `content/source/profile.json` and run `pnpm check:content`.
- Update project titles/summaries/tools in `content/projects.ts`.

## 4. Contact Form Email Delivery
- Copy `.env.example` to `.env.local`.
- Add your `RESEND_API_KEY` (recipient defaults to `nurtenosmanova242@gmail.com`).

## 5. Deploying to Vercel
1. Push `main` to GitHub and import the repo in Vercel.
2. Add environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`).
3. Vercel automatically builds with `pnpm build` and enables preview deployments per PR.
