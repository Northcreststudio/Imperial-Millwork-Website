# AI imagery plan: Imperial Custom Millwork

Prepared by Northcrest Studio, December 18, 2026.
Goal: use AI tools (Higgsfield or similar) to make the site look better and sell harder, **without showing anything Imperial didn't actually build.**

---

## The one rule: no fake befores or afters

We will **not** generate "before" photos for finished jobs, or "after" photos for unfinished ones, and show them as Imperial's work.

- **It's misleading advertising.** Canada's Competition Act bans false or misleading claims about a business, and an AI "after" shown as a finished job is one. The penalties are real, and a competitor or customer can complain.
- **It breaks Google's rules.** Google Business Profile removes misleading photos and can suspend the listing, which is our biggest local-search asset (see `seo-aeo-plan.md`).
- **It backfires.** People will ask for "that kitchen". If what Mike builds doesn't match the picture, it costs a review and the job.
- **It breaks our own rule.** The handoff says photos must be the client's own work, with no stock and no AI-generated images. This plan only relaxes that for the clearly-labelled uses below, **if Tommy signs off.**

---

## What AI can do for us (honest uses)

| # | Use | Tool examples | Rule |
|---|---|---|---|
| 1 | **Clean up real photos:** fix white balance, straighten verticals, brighten dark rooms, remove clutter (paint cans, ladders, a jacket on the island), remove reflections, upscale small images | Photoshop Generative Fill, Lightroom AI masking, Topaz Photo AI, Magnific | Never change the millwork itself: no adding cabinets, changing finishes or "fixing" joints. Keep the original file. |
| 2 | **Motion from real photos:** a slow camera push or parallax on our best photos for the hero, social posts and Google posts | Higgsfield (image-to-video, camera moves), Runway, Kling, Luma | Small camera moves only. Check every frame: AI video can invent handles, add drawers or warp lines. Reject any clip where the work changes. |
| 3 | **Design concepts for quotes:** "here's an idea for your space" mockups during the sales process | Higgsfield, Midjourney, Krea, Photoshop | Always stamped "Concept rendering, AI-generated, not a completed project". Never in the gallery, Google Business Profile or Houzz. |
| 4 | **Brand graphics:** textures, wood-grain backgrounds, icons, social templates | Any image model, Figma | Fine. These don't claim to show work. |
| 5 | **Rescue rejected photos:** the handoff lists good projects rejected for clutter (coffee bar with paint cans, kitchen with a jacket on the island, bunks with mattresses in plastic, trundle bunk with a sanding block) | Generative fill (use 1) | Remove only the clutter. If the clean-up needs the AI to rebuild any millwork, drop the photo. Show Tommy before and after the edit, and log it (below). |

---

## Real befores and afters (the content that actually converts)

A before/after slider with **real** photos is the most persuasive thing on a contractor's site, so we start collecting them now.

**For Mike, on every job from now on:**
1. **Before:** 3 to 4 phone photos of the empty room or old work, from the corners and straight on. Horizontal. Lights on.
2. **During:** 2 to 3 photos of the build: in the shop, dry fit and install. These prove the work is theirs.
3. **After:** the same angles as the before photos. Tidy the room first: no tools, ladders or paint cans.
4. Send them to Cathy or Tommy with the job name and room.

**On the site:** when we have 3 real pairs, we add a draggable before/after slider on the home page and on each matching service page, plus "Project" pages from the SEO plan. Those pairs also make strong Google Business Profile posts and reels.

---

## Production workflow (what we do this month)

1. **Pick 6 hero photos:** lake-1, ceiling-1, wine-1, entertainment-1, kitchen-3, beams-2.
2. **Clean them up (use 1):** colour and light correction, vertical lines straightened. Export a 2400px version for the full-screen hero, which is sharper on big screens than the current 1206px.
3. **Make motion versions (use 2):** in Higgsfield or Runway, do one 5 to 6 second slow push-in or parallax per photo. Review frame by frame and reject anything that changes the woodwork. Export as a short, muted, looping MP4 under 2 MB, with the still photo as the poster image. They can replace the hero slideshow on desktop; phones keep the still photos to save data.
4. **Rescue 3 to 5 rejected photos (use 5),** if the edits pass review.
5. **Log every edit** in `photos/EDITS.md`:
   - file name;
   - what was changed (for example, "removed paint cans from counter");
   - tool used;
   - who approved it.
   Keep the original next to the edit as `name.orig.jpg`.
6. **Add alt text and captions** that describe the real work.

---

## Labels

| Image type | Label |
|---|---|
| Real photo, light retouch (colour, straighten, clutter removed) | None needed. Keep the edit log. |
| Real photo turned into motion | None needed if the work is unchanged. Keep the edit log. |
| AI concept rendering | "Concept rendering, AI-generated, not a completed project", printed on the image |
| AI brand graphics | None |

---

## Decisions (Tommy, December 18, 2026)
1. **Approved:** AI images are fine under the limits above (uses 1, 2, 4 and 5 on the site; use 3 only in sales conversations). Still no fake befores or afters.
2. **Tool choice:** Higgsfield for motion, Adobe Generative Fill for clean-up. Check current pricing before subscribing.
3. **Mike's photos:** ask him to take before/during/after photos on the next job, but **don't rely on it.** The site must look complete with the current photos and AI-enhanced versions of them.
