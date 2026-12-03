<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Business details (name, contact, services, prices) live in `src/lib/business.ts`; pages read from it so edits happen in one place. `src/test/business.test.ts` guards the prices.
- Photos are self-hosted WebP renditions in `public/images`, catalogued in `src/lib/images.ts` and `src/lib/dogs.ts`; this keeps independent deployments free of a hosting-specific asset proxy. Retain unused CDN pointers for earlier published versions.
- Shared header/footer are rendered in `src/routes/__root.tsx` around `<Outlet />`; each section is its own route file.
- Each service has a detail page at `/services/$slug` (`src/routes/services_.$slug.tsx`, un-nested so it is its own page, not a child of the services list); its content comes from the service entry in `business.ts`.
- Preload visible route links and keep a lightweight shared pending view in the router so split page downloads show feedback without replacing server-rendered content.
- Centralize the production origin and URL validation in `src/lib/site-origin.ts`, page metadata in `src/lib/site-config.ts`, schema/head generation in `src/lib/seo.ts`, and business facts in the existing business module so deploy output and page metadata share one origin policy.
- Every route declares its required sitemap decision; the runtime sitemap derives static URLs from the router and dynamic URLs from the public service collection, with no fabricated lastmod dates.
- Use `vite.netlify.config.ts` for independent Netlify builds with Nitro's Netlify SSR adapter and explicit public-page prerendering; the editor config stays separate so preview infrastructure cannot leak into deployment.
- Keep home portrait positioning and the booking stack's proportional spacing in the home-prefixed CSS rules so the portrait can cross section boundaries without affecting other pages.
- Animated DogMark instances reveal the unchanged silhouette through sequential wide masked strokes driven by one progress variable; anchor the finishing ease to the tongue stroke's computed start so its slowdown stays aligned with the drawing. The luminance mask holds the tongue outline back (black copy under the tongue stroke) because earlier wide strokes would otherwise uncover it early.
