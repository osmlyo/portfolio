# Post-Launch Backlog

1. **Replace Studio Explorations with Blender `.glb` Models:** Export Nurten's real character sculpts from Blender (Draco compressed, ≤ 40k tris) into `public/models/` and link them in `content/projects.ts`.
2. **Complete Remaining `TODO(content)` Profile Items:** Add confirmed About bio, 3rd LinkedIn education entry, remaining 2 LinkedIn skills, and language proficiency levels in `content/source/profile.json`.
3. **Resend Production Email:** Add `RESEND_API_KEY` in Vercel Environment Variables so `/api/contact` sends live emails to `nurtenosmanova242@gmail.com`.
4. **Custom Domain & Search Console:** Connect custom domain on Vercel, enable HSTS, and submit `/sitemap.xml` to Google Search Console.
5. **Optional Spatial Audio:** Add subtle opt-in ambient soundscape (muted by default) for the 3D atelier.
