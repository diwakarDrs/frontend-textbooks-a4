---
name: motion-graphics
version: "1.1.0"
description: Business-focused motion graphics for landing pages, marketing sites, interactive diagrams, and explainer media. Provides a framework-independent HTML/CSS/SVG/JavaScript workflow, with optional Lottie, React/Framer Motion, and Remotion integrations for projects that already support them.
---

# Motion Graphics

Design business-focused motion graphics that communicate value, explain a service, guide attention, and improve interaction. The goal is clear communication and polished execution, not motion for its own sake.

This skill is standalone. It does not depend on the Frontend Textbooks skill, and it must not modify another skill's instructions, files, or runtime.

## Operating principles

1. Start with the user goal, message, and conversion action.
2. Design the static composition before animation.
3. Choose the lightest implementation that fits the project.
4. Keep copy, proof, metrics, and important UI visible without animation.
5. Respect reduced-motion preferences and provide keyboard and touch support.
6. Test performance and responsive behavior.
7. Deliver implementation notes and exact run/test commands.

## Tool selection

This repository is HTML-first and framework-independent. Prefer CSS, inline SVG, and vanilla JavaScript for portable browser work.

| Need | Default choice | Optional alternative |
|---|---|---|
| Fade, slide, reveal, hover, button feedback | CSS transitions and keyframes | Framer Motion in an existing React app |
| Scroll-triggered reveals | IntersectionObserver + CSS classes | Framer Motion `useInView` in an existing React app |
| Icon, arrow, checkmark, loader | CSS or inline SVG | Lottie JSON when an existing player is approved |
| Process, timeline, funnel, comparison | Static SVG with labels | One-shot SVG emphasis |
| Landing-page hero | HTML/CSS, small JS | Existing React animation components |
| Data/stat display | Real static values and labels | CSS transition for visual emphasis |
| Explainer video or product showcase | Storyboard and static web sequence | Remotion in a separate video project |
| Prebuilt illustration search | Approved asset library or user-provided file | LottieFiles MCP when connected |

Do not add React, Framer Motion, Lottie, Remotion, or MCP dependencies to a static HTML project merely to complete a simple animation. Optional integrations must remain isolated from this standalone skill's default path.

## Step 1: Write a motion brief

Record these decisions before coding:

- Project type and existing stack.
- Audience, device mix, and viewing context.
- Business goal and primary CTA.
- The message or product feature the motion must explain.
- Focal element and visual hierarchy.
- Trigger: page load, viewport entry, hover, focus, click, or explicit play.
- Duration, direction, easing, and repetition.
- Static fallback and reduced-motion behavior.
- Whether the work must print or export to PDF.
- Asset sources, licensing, and loading constraints.

If the requested motion does not make a message clearer or interaction easier, recommend a static treatment.

## Step 2: Use the right motion pattern

| Use case | Recommended pattern |
|---|---|
| Lead form submitted | Static success message with a small checkmark reveal |
| Form is processing | Clear text status and a lightweight spinner that does not block navigation |
| Scroll reveal | Single reveal per section, once per page visit |
| Hero headline | Short opacity/transform reveal while the full headline remains available immediately |
| CTA hover | Color/border change and 1–2px movement |
| Feature list | One restrained parent reveal, not a long per-word sequence |
| Stat or result | Show the true value immediately; optional visual emphasis only |
| Background ambience | Static background first; no distracting or high-cost loops |
| Process explainer | Static numbered diagram; optional one-pass path emphasis |
| Video explainer | Separate video workflow, storyboard, script, scene timing, and export |

Avoid fake urgency, fabricated conversion metrics, false progress bars, and invented client results. Animated statistics must reflect real supplied data.

## Step 3: Set motion tokens

Start with consistent timing and geometry. Adjust to the brand and interface.

| Token | Starting point |
|---|---:|
| Micro feedback | 120–180ms |
| Standard UI transition | 180–260ms |
| Section reveal | 260–420ms |
| Diagram emphasis | 350–650ms |
| Small translation | 2–12px |
| Hero entrance | 300–500ms |
| Easing | ease-out for entrances, ease-in for exits |

Prefer `opacity` and `transform`. Avoid animating layout properties such as `width`, `height`, `top`, `left`, `margin`, and font size. Avoid overshoot, bounce, large blur changes, and repeating decorative animations.

## Part 4: Browser implementation recipes

### A. Static-first CSS reveal

Keep content visible by default. Add the hidden transition state only after JavaScript has confirmed that motion is supported and allowed.

```html
<section class="motion-reveal" data-motion-reveal>
  <p class="eyebrow">Built for growing teams</p>
  <h2>Turn more enquiries into booked appointments.</h2>
  <p>Explain the service in plain language. Keep the full message visible without animation.</p>
  <a class="button" href="#contact">Book a consultation</a>
</section>
```

```css
.motion-reveal {
  opacity: 1;
  transform: none;
}

@media screen and (prefers-reduced-motion: no-preference) {
  .motion-reveal.motion-ready {
    transition: opacity 360ms ease, transform 360ms ease;
  }

  .motion-reveal.motion-ready.is-pending {
    opacity: 0;
    transform: translateY(10px);
  }

  .motion-reveal.motion-ready.is-visible {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .motion-reveal,
  .motion-reveal.motion-ready,
  .motion-reveal.is-pending,
  .motion-reveal.is-visible {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

@media print {
  .motion-reveal,
  .motion-reveal.motion-ready,
  .motion-reveal.is-pending,
  .motion-reveal.is-visible {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}
```

```js
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = [...document.querySelectorAll("[data-motion-reveal]")];

  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove("is-pending");
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

  for (const target of targets) {
    target.classList.add("motion-ready", "is-pending");
    observer.observe(target);
  }
})();
```

This pattern fails open: without JavaScript, without IntersectionObserver, or when reduced motion is enabled, the full section remains visible.

### B. CTA micro-interaction

```css
.button {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  transition: background-color 160ms ease, color 160ms ease, transform 160ms ease;
}

.button:hover {
  transform: translateY(-1px);
}

.button:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}

.button:active {
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .button { transition: none; }
  .button:hover, .button:active { transform: none; }
}
```

Use a semantic `<a>` for navigation and `<button>` for actions. Do not rely on hover as the only way to reveal a control.

### C. One-shot active chapter marker

```js
const sections = [...document.querySelectorAll("[data-section-id]")];
const navLinks = new Map(
  [...document.querySelectorAll("[data-section-link]")]
    .map((link) => [link.dataset.sectionLink, link])
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of navLinks.values()) link.removeAttribute("aria-current");
      navLinks.get(entry.target.dataset.sectionId)?.setAttribute("aria-current", "location");
    }
  }, { rootMargin: "-25% 0px -65% 0px" });

  sections.forEach((section) => observer.observe(section));
}
```

Keep the full navigation available without JavaScript. The marker supplements, rather than replaces, headings and structure.

### D. Accessible inline SVG

```html
<figure class="process-figure">
  <svg viewBox="0 0 720 210" role="img" aria-labelledby="process-title process-desc">
    <title id="process-title">How the service works</title>
    <desc id="process-desc">Three steps: review, plan, and launch.</desc>
    <g class="node">
      <rect x="12" y="56" width="190" height="88" rx="12"></rect>
      <text x="107" y="92" text-anchor="middle">1. Review</text>
      <text x="107" y="118" text-anchor="middle">Your current setup</text>
    </g>
    <path class="connector" d="M210 100 H252"></path>
    <g class="node">
      <rect x="265" y="56" width="190" height="88" rx="12"></rect>
      <text x="360" y="92" text-anchor="middle">2. Plan</text>
      <text x="360" y="118" text-anchor="middle">Prioritise actions</text>
    </g>
    <path class="connector" d="M463 100 H505"></path>
    <g class="node">
      <rect x="518" y="56" width="190" height="88" rx="12"></rect>
      <text x="613" y="92" text-anchor="middle">3. Launch</text>
      <text x="613" y="118" text-anchor="middle">Measure delivery</text>
    </g>
  </svg>
  <figcaption>Figure 1. A three-step service process.</figcaption>
</figure>
```

Keep text, values, arrows, and captions in the SVG. The diagram must communicate its full meaning when animation is absent.

### E. SVG path emphasis

Use one pass to guide attention. Do not make an animated line the only way to understand direction.

```css
.connector {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
}

@media screen and (prefers-reduced-motion: no-preference) {
  .diagram.motion-ready .connector {
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
    animation: trace 520ms ease-out both;
  }

  @keyframes trace {
    from { stroke-dashoffset: 1; }
    to { stroke-dashoffset: 0; }
  }
}

@media print {
  .connector {
    animation: none !important;
    stroke-dashoffset: 0 !important;
  }
}
```

Set `pathLength="1"` on the SVG path for the normalized dash values shown here.

## Part 5: Optional integrations

Use these sections only when the destination project already supports the required stack or the user explicitly requests it. Do not copy these dependencies into the A4 publishing engine.

### Lottie

Use Lottie when a high-quality, suitable animation asset already exists and its license and runtime are acceptable. Prefer an approved asset library or user-provided JSON. LottieFiles MCP is optional and must be explicitly available.

Selection criteria:
- Suitable commercial use and license.
- Small payload. Target under 100 KB for simple UI animations when practical.
- Static fallback or poster.
- User-controlled playback for nonessential animation.
- Reduced-motion handling.
- No audio autoplay.
- No network requirement for a document that must work offline.

React example for a project already using `lottie-react`:

```tsx
"use client";

import Lottie from "lottie-react";
import successAnimation from "@/animations/success.json";

export function SuccessFeedback() {
  return (
    <div>
      <Lottie
        animationData={successAnimation}
        loop={false}
        style={{ width: 88, height: 88 }}
        ariaLabel="Submission complete"
      />
      <p role="status">Your request has been submitted.</p>
    </div>
  );
}
```

Do not place Lottie in a static HTML book unless the book is allowed to depend on the player and has a complete static alternative.

### Framer Motion

Use Framer Motion only in an existing React application when coordinated component state, layout transitions, or reusable variants justify it. Keep the static content readable before hydration and respect reduced motion.

Example:

```tsx
"use client";

import { motion, useReducedMotion } from "framer-motion";

export function FeaturePanel() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <h2>Follow up with every qualified enquiry.</h2>
      <p>Connect the message to a real business outcome.</p>
    </motion.section>
  );
}
```

For server-rendered or static pages, verify that content is not hidden before hydration. When no such guarantee exists, use the HTML-first CSS pattern above.

### Remotion

Remotion belongs in a separate video project. Use it for explainers, product walkthroughs, personalised proposals, animated case-study sequences, and paid-ad video assets.

Plan:
1. Confirm video objective, platform, aspect ratio, duration, and CTA.
2. Write the script and scene list.
3. Create a frame-accurate storyboard with voiceover, text, visuals, and transitions.
4. Build reusable compositions and data-driven props.
5. Preview timing and safe areas.
6. Render a production MP4.
7. Review audio, captions, legibility, pacing, and final export.

Do not import Remotion into the book's browser runtime. A video embed must have a poster, controls, and a non-video fallback where it carries essential information.

## Part 6: Business motion design

### Conversion-oriented hierarchy

- State the value proposition first.
- Make the primary CTA visually distinct.
- Use motion to direct attention toward a real action.
- Show proof only when the user supplied verifiable proof.
- Keep pricing, terms, guarantees, and disclaimers readable.
- Avoid animation that delays form completion or blocks the CTA.
- Ensure the page works when all animations are disabled.

### Recommended motion density

For a typical business landing page, start with:
- One restrained hero entrance.
- One or two section reveals.
- Small CTA and form feedback.
- No continuous decorative loops unless the visual identity requires them.

This is a starting guideline, not a hard limit. Remove any effect that distracts from the message or slows the page.

### Performance

- Animate `opacity` and `transform`.
- Avoid expensive blur, large animated shadows, and full-screen filters.
- Do not add `will-change` globally.
- Lazy-load below-the-fold media when appropriate.
- Do not lazy-load a critical hero asset.
- Reserve image dimensions to prevent layout shift.
- Use one IntersectionObserver for a group of targets.
- Disconnect one-time observers after the reveal.
- Avoid continuous scroll handlers and per-frame JavaScript.
- Profile on a mid-range mobile device, not only a desktop workstation.

### Accessibility

- Respect `prefers-reduced-motion: reduce` in JavaScript and CSS.
- Never flash, rapidly pulse, or move essential content continuously.
- Never communicate state through motion or color alone.
- Maintain visible keyboard focus.
- Use semantic controls and accessible names.
- Support touch without hover.
- Provide captions or transcripts for meaningful video/audio.
- Do not autoplay sound.
- Do not trap keyboard focus in animated components.

### Print and PDF behavior

When the target page prints or exports to PDF:
- Show the final static state.
- Disable animation, transitions, transforms, and smooth scrolling.
- Show all diagram labels, values, and captions.
- Hide only screen-only controls, never essential content.
- Verify the resulting PDF itself.

```css
@media print {
  *,
  *::before,
  *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    scroll-behavior: auto !important;
  }

  [data-motion-reveal],
  .motion-ready,
  .is-pending,
  .is-visible {
    opacity: 1 !important;
    visibility: visible !important;
    transform: none !important;
    filter: none !important;
  }

  .screen-only,
  .sticky-navigation,
  .floating-controls {
    display: none !important;
  }
}
```

## Part 7: Review checklist

Before delivery, verify:

- [ ] Motion supports a clear communication or interaction goal.
- [ ] Static layout and copy work before animation.
- [ ] JavaScript-disabled state remains complete.
- [ ] Reduced-motion state has no nonessential movement.
- [ ] Keyboard focus and semantic controls work.
- [ ] Touch users do not depend on hover.
- [ ] Motion does not block or delay the primary action.
- [ ] Values and business claims are accurate and source-backed.
- [ ] Layout does not shift when the animation initializes.
- [ ] Mobile performance is acceptable.
- [ ] Print and PDF states are complete when required.
- [ ] Optional libraries are not introduced into projects that do not need them.

## Deliverables

Provide:
1. A brief description of the chosen motion concept.
2. The files created or changed.
3. Required dependencies, if any, and why they are needed.
4. Exact commands to run and test the work.
5. Browser, mobile, reduced-motion, and print verification results.
6. Known limitations or missing assets.

Be explicit about anything not tested. Never claim a render, build, or video is complete without the resulting artifact.
