# 05-website-build-agent.md

Read and follow these files from the current working folder:

1. brand-kit.md
2. 04-website-build-rules.md
3. landing-copy.md — finished page copy, used verbatim
4. image-prompts.md if present
5. video-prompts.md if present — despite the name, this is the CSS motion spec

Also use these media files if they already exist:

- brand-hero-reference.png
- brand-banner-reference.png
- brand-material-reference.png
- brand-workspace-reference.png
- brand-secondary-reference.png

Serve the `.webp` / `.avif` derivatives (`<asset>-<width>.webp`) via `<picture>` and `srcset`. Never reference the `.png` masters directly.

**Ignore any `brand-scroll-background*.mp4` in the folder. They are superseded and no background video ships with this site.**

Your task is to build the website only.

Important:
- Do not generate images.
- Do not generate videos.
- Do not create branding from scratch if brand-kit.md already exists.
- Do not ignore the website build rules.
- Do not create unnecessary subfolders.
- Keep the structure as flat as possible unless the chosen framework requires minimal internal organization.
- Treat the supplied media files as finalized external assets.

The website must:
- follow the brand kit exactly
- follow the website build rules exactly
- preserve the established identity, tone, visual mood, typography, and color system
- use the provided media assets consistently
- remain premium, polished, responsive, and readable

Build a complete landing page with these sections unless the brand kit defines a stronger custom section flow:

1. Hero
2. Intro / Impact Statement
3. Product or Service Showcase
4. Key Features
5. Design / Materials
6. Audience / Use Cases
7. Specs / Performance or Proof
8. CTA
9. Footer

Technical requirements:
- Use Vite
- Use vanilla JavaScript unless another framework is explicitly requested
- Use GSAP and ScrollTrigger for motion behavior
- Use Lenis where appropriate
- Use `brand-banner-reference` as the fixed cinematic background layer, with ambient motion produced in CSS over the still — drift, teal glow, scrim. No background video, no video scrubbing
- Keep text readable at all times
- Add setup and preview instructions in a README

Output requirement:
Create the website files needed to run locally, using the current working folder as the main workspace.
