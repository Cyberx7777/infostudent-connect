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

## Site architecture
- Keep the public website as one index route with section anchors because the brief explicitly requests a single smooth-scrolling page.
- Use shared semantic CSS tokens and the existing Button component for consistent presentation and controls.
- Keep unprovided results, timeline details, and contact values as unpersisted editable fields; do not imply that visitor edits are official published data.
- Do not generate the website QR code until a definitive public URL is confirmed.
