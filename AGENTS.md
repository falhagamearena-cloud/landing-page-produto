<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the user-supplied RaaS Defender game as a standalone static HTML page under `public/` and link to it from the main page; its self-contained rendering and gameplay should remain independent of the landing page.
- Store RaaS Defender leaderboard entries in Lovable Cloud through the validated public ranking route so scores are shared across devices.
- Keep the user-supplied intralogistics interactive drawing as a standalone static HTML page under `public/` embedded in the simulation section; its original interactions rely on its own script and scaled canvas.
- Serve uploaded landing-page media through asset pointers; provide WebM and compatible MP4 sources plus a poster for background videos to preserve playback across browsers.
- Load the HubSpot developer form embed on first contact intent after hydration; avoid external form DOM mutations and download work during the initial React hydration.
- Render the hero poster as a high-priority image before starting background video, and use on-demand loading for below-fold videos to reduce initial network contention.
