---
name: Yan AI Learning Coach
description: A cool-paper engineer lab notebook for focused, traceable learning conversations.
colors:
  deep-ink-rail: "#142238"
  rail-text: "#d9e2ee"
  cool-lab-paper: "#f0f3f1"
  notebook-ink: "#162235"
  technical-muted: "#596878"
  cobalt-panel: "#2557cf"
  signal-green: "#b8e34c"
  status-green: "#7cdda7"
  failure-ink: "#913f36"
  rule-line: "#ccd3d9"
  strong-rule: "#9eabb8"
  grid-line: "rgba(72, 99, 132, 0.075)"
  focus-blue: "#1d58dc"
  focus-halo: "rgba(37, 87, 207, 0.18)"
typography:
  display:
    fontFamily: "Aptos, PingFang SC, Microsoft YaHei, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.75rem)"
    fontWeight: 650
    lineHeight: 1.03
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Aptos, PingFang SC, Microsoft YaHei, Segoe UI, sans-serif"
    fontSize: "clamp(1.65rem, 3vw, 2.25rem)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Aptos, PingFang SC, Microsoft YaHei, Segoe UI, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "Aptos, PingFang SC, Microsoft YaHei, Segoe UI, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "SFMono-Regular, Cascadia Code, Liberation Mono, Consolas, monospace"
    fontSize: "0.62rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.06em"
rounded:
  precise: "2px"
  field: "3px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  section: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.notebook-ink}"
    textColor: "#fff"
    rounded: "{rounded.precise}"
    padding: "0.55rem 0.8rem 0.55rem 1rem"
    height: "2.4rem"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-panel}"
    textColor: "#fff"
    rounded: "{rounded.precise}"
    padding: "0.55rem 0.8rem 0.55rem 1rem"
    height: "2.4rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.notebook-ink}"
    rounded: "{rounded.precise}"
    padding: "0.5rem 0.7rem"
  prompt-link:
    backgroundColor: "transparent"
    textColor: "#dbe3ee"
    padding: "0.65rem 0"
    height: "2.5rem"
  prompt-card:
    backgroundColor: "rgba(255, 255, 255, 0.72)"
    textColor: "{colors.notebook-ink}"
    rounded: "{rounded.precise}"
    padding: "1rem 1rem 1.05rem"
    height: "7.7rem"
  message-user:
    backgroundColor: "{colors.cobalt-panel}"
    textColor: "#f9fbff"
    padding: "1rem 1.25rem 1.2rem"
  message-assistant:
    backgroundColor: "rgba(255, 255, 255, 0.74)"
    textColor: "{colors.notebook-ink}"
    padding: "1rem 1.25rem 1.2rem"
  input-composer:
    backgroundColor: "#fff"
    textColor: "{colors.notebook-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "0.8rem 0.9rem 0.75rem"
  message-thinking:
    backgroundColor: "rgba(255, 255, 255, 0.5)"
    textColor: "{colors.notebook-ink}"
    padding: "1rem 1.25rem 1.2rem"
  error-strip:
    backgroundColor: "#fff0eb"
    textColor: "#70271f"
    rounded: "{rounded.precise}"
    padding: "0.65rem 0.75rem"
---

# Design System: Yan AI Learning Coach

## Overview

**Creative North Star: "Engineer Lab Notebook"**

This is a working technical notebook, not a stack of generic chat cards. A deep index rail holds session identity, suggested questions, and trace-like metadata while a cool, visibly gridded sheet provides the place to ask, read, and continue learning. Cobalt marks the learner's active question; a restrained paper treatment keeps coach explanations readable and traceable. Signal green appears as a registration mark—an offset, almost printed-accent edge—rather than as a decorative ambient glow.

The shipped interface is deliberately focused: an empty notebook, a permanent composer, one request state, recoverable errors, and a request identifier for successful answers. The visual system supports learning and inspection over chatbot spectacle. The literal graph-paper grid is an intentional part of this approved technical-notebook world, not an accidental checkerboard or a pattern to be removed. The Impeccable grid detector advisory is therefore an expected and domain-appropriate exception.

**Key Characteristics:**
- Cool lab paper, exposed registration grid, and precise one-pixel rules.
- Deep-ink indexing rail with compact monospaced metadata.
- Cobalt learner questions, paper-toned coach notes, and signal-green registration offsets.
- Square, engineered geometry with restrained tonal lift rather than soft cards.
- Clear empty, thinking, sent, failed, retry, and reset states.
- Chinese-first labels with mixed Chinese and English technical metadata.

## Colors

The palette behaves like ink, paper, plotting color, and status marks on a lab sheet. Color carries role and state; it never substitutes for a written label.

### Primary
- **Cobalt Panel** is reserved for the active learner question, the signature empty-state symbol, strong plot accents, and the send-button hover response.
- **Notebook Ink** is the default reading color and the resting send-button fill. It gives the workspace authority without making the paper feel black.

### Secondary
- **Signal Green** is a registration color for the brand square, question offsets, session count, and success-adjacent accents. Use it as a small edge or mark, not as a large background.
- **Status Green** is limited to the live-session status dot and its quiet halo.

### Tertiary
- **Failure Ink** identifies a failed learner note; the surrounding light error strip, readable copy, and actions complete the state so failure is never color-only.
- **Focus Blue** and **Focus Halo** mark keyboard and composer focus without changing the underlying component hierarchy.

### Neutral
- **Deep Ink Rail** is the high-authority index surface; its lighter text and rules are contained inside the rail.
- **Rail Text** is the rail's default label and navigation text before hover or status accents apply.
- **Cool Lab Paper** is the primary workspace field. **Grid Line** sits behind content at a regular plotting interval and remains visible in open areas.
- **Technical Muted** carries explanations, metadata, and de-emphasized labels while remaining darker than the grid.
- **Rule Line** and **Strong Rule** separate notebook regions, input edges, and assistant entries without relying on elevation.

### Named Rules
**The Registration Accent Rule.** Signal green should read as a technical alignment mark or offset edge, never as a broad wash, primary action fill, or decorative confetti.

## Typography

**Display / Body Font:** Aptos with PingFang SC, Microsoft YaHei, Segoe UI, and sans-serif fallbacks.  
**Label / Mono Font:** SFMono-Regular with Cascadia Code, Liberation Mono, Consolas, and monospace fallbacks.

The sans family keeps longer Chinese learning content calm and direct. The mono family belongs to evidence: phase labels, request IDs, counters, keyboard hints, role metadata, and compact notebook controls. Do not use mono for multi-paragraph coach explanations.

### Hierarchy
- **Display** is for the open-notebook question and other first-level workspace prompts.
- **Headline** is the rail thesis and remains line-broken through a narrow measure.
- **Title** is compact interface identity: the current-note title, brand name, and control labels.
- **Body** carries prompts, messages, empty-state guidance, and recoverable error copy. Preserve normal reading line height and allow long technical strings to wrap.
- **Label** is sentence-fragment metadata or an interface label, using mono only when the information functions like an index, command, state, or trace.

### Named Rules
**The Evidence Type Rule.** Numbers, request IDs, phases, endpoint paths, keyboard shortcuts, and message indices use mono; explanations use the human-readable sans stack.

## Layout

The desktop shell is a full-height two-column notebook: an `18rem` dark index rail followed by a fluid gridded workspace. The workspace is a three-row grid—header, independently scrolling conversation, permanent composer—so input and recovery actions remain reachable while a conversation grows.

The visible notebook grid repeats every `32px` in both directions. It belongs to the technical world and must stay legible in open space behind the conversation. Major content uses paper-toned interruption surfaces so the grid supports rather than competes with reading.

Content stays within controlled measures. The empty notebook centers a three-card prompt set; the message stream centers at a wider notebook column, with learner questions right-aligned and coach notes using most of the available measure. Use wrapping for long prompts, model responses, request IDs, and endpoints rather than horizontal overflow.

At `820px` and below, the rail becomes a compact top strip containing brand and session count. Its thesis, prompt index, and API footer disappear; the workspace occupies the remaining viewport height and prompt suggestions become a single column. At `520px` and below, remove secondary hints, allow the header and composer to keep essential actions visible, make the send button full-width, stack error recovery actions, and retain a minimum page width of `320px`.

### Interaction and State Rhythm
- The composer is always the final workspace region. As the textarea grows, cap it at `11rem` before internal behavior takes over.
- New records and new replies are appended in order; the view moves to the end of the conversation.
- Enter submits; Shift + Enter inserts a newline. IME composition must not accidentally submit.
- Suggested prompts only populate and focus the composer; they do not send automatically.
- A submitting state blocks duplicate requests and prevents reset, prompt selection, edits, and retry until the current request settles.

### Named Rules
**The Working Sheet Rule.** The conversation is content on a notebook page, not a floating panel ecosystem. Keep the grid, rule lines, and permanent composer visible while allowing only the conversation region to scroll.

## Elevation & Depth

The system is flat by default and uses fine rules, tonal interruption, and small hard offsets to create hierarchy. Hard signal offsets make notebook-like registration explicit; soft shadows are limited to prompt cards, assistant notes, and the permanent composer so they remain distinguishable on the grid.

### Shadow Vocabulary
- **Registration Offset:** a hard offset used by the brand mark, empty-state symbol, learner question, and failed question.
- **Prompt Lift:** a quiet low shadow at rest and slightly stronger lift on hover, paired with a two-pixel upward translation.
- **Paper Lift:** a low, broad shadow for a coach note.
- **Composer Lift:** the deepest soft shadow, reserved for the permanent writing surface.
- **Focus Ring:** a three-pixel focus halo plus the visible cobalt edge of the composer.

### Named Rules
**The Flat-By-Default Rule.** Depth responds to role or interaction. Do not add ambient shadows to the rail, grid, text blocks, or every notebook entry.

## Shapes

Geometry is precise and nearly square. Repeated control corners are `2px`; the larger composer uses `3px`. Circular geometry is reserved for status dots, while the brand mark, prompt cards, buttons, messages, and composer remain angular. Borders are one-pixel technical rules rather than pill-shaped containers.

The signature silhouette is a cobalt or ink block with a small green registration offset. Rotation is intentionally confined to the empty-state symbol, not reused across message notes or controls. Dashed rules belong to the thinking state because the entry is provisional.

## Components

### Buttons
- **Primary:** the send action uses a deep-ink resting fill, white label, compact right-aligned arrow, and engineered corner shape. Hover changes to cobalt and lifts by one pixel; submitting and empty drafts disable it.
- **Secondary:** the reset control is transparent with a strong rule at rest and inverts to ink/white on hover. Retain the explicit "new record" label even when the control is disabled.
- **Focus:** every interactive button keeps a visible three-pixel cobalt focus outline with offset. Disabled controls become visibly subdued and communicate their unavailable state to assistive technology.

### Prompt Navigation and Starter Cards
- Desktop rail links are full-width, ruled text rows with a trailing arrow. Hover introduces slight horizontal inset and turns the label signal green.
- The empty-state suggestions are three equal paper cards on desktop and one column on narrow screens. They show a mono category, readable task text, and arrow affordance. Selecting a card transfers the full prompt into the composer and moves focus there.
- Do not auto-submit a suggestion and do not hide the prompt's actual wording behind the category.

### Learner and Coach Notes
- Learner notes are cobalt, right-aligned, and offset in signal green. Their metadata names the role and sequence number.
- Coach notes are paper-toned, wider, lightly lifted, and marked by a short cobalt rule at the top edge. Successful answers include the request identifier as trace metadata.
- Failed learner notes switch to failure ink and a pale red offset, retain the original question, and append an explicit "no reply received" status.

### Composer
- The composer is a white, nearly square writing field on the permanent lower notebook band. A visible mono label sits above the textarea.
- Focus is expressed by a cobalt border, halo, and retained shadow; it must not depend on a disappearing placeholder.
- The textarea starts compact, auto-expands with draft length, and reaches an internal maximum without moving the action out of reach.
- The toolbar exposes Enter/Shift + Enter conventions on larger screens and prioritizes the send action at narrow widths.

### Thinking and Error States
- Thinking is a provisional paper note with a dashed rule and three scanning lines. The conversation region announces it as busy and the motion is disabled by the user's reduced-motion preference.
- Errors appear in a written alert strip above the composer with the heading, server-safe error message, and distinct edit/retry actions.
- Retry replays the preserved failed context. Returning to edit restores the failed question to the composer and removes only that unresolved note; earlier failed notes remain historical evidence.
- A successful new request sends only valid sent context and excludes failed messages from API history.

### Accessibility and Announcements
- The page language is Chinese, the composer has an explicit programmatic label, suggested-question navigation is named, and the conversation is a polite live region.
- Focus remains visible on buttons and the textarea. The user should be sent back to the composer after choosing a prompt, resetting, or editing a failed question.
- Status and errors are carried in text, not inferred from green, red, or animation alone.
- Respect `prefers-reduced-motion: reduce` for note entry, scan animation, transforms, and transitions.
- Keep essential controls text-labeled; decorative marks, arrows, and loading bars are hidden from assistive technology or replaced by a useful live label.

## Do's and Don'ts

### Do:
- **Do** preserve the literal `32px` graph-paper grid as the approved visual signature; if the Impeccable detector reports it, treat that advisory as intentional rather than disabling or hiding it.
- **Do** distinguish learner, coach, thinking, and failed content through role labels, wording, shape, and placement as well as color.
- **Do** keep the composer and request recovery controls available while the conversation scrolls.
- **Do** use signal green sparingly as a registration offset or session mark.
- **Do** keep interaction response near the action: composer focus, alert copy, explicit disabled states, request IDs, and retry/edit choices.
- **Do** collapse only nonessential rail and helper content at narrow widths; retain conversation, navigation to reset, labeled input, and the send action.

### Don't:
- **Don't** replace the gridded notebook with a blank SaaS dashboard, floating card feed, or generic rounded chat bubbles.
- **Don't** use rounded pills, oversized radii, glass effects, or decorative gradients as the default component language.
- **Don't** turn status information into color-only indicators, hide focus, or remove labels to gain density.
- **Don't** auto-submit starter prompts, allow duplicate submits, or reset an active request.
- **Don't** show product capabilities such as RAG, tools, memory, account UI, or persistent sessions as if they are implemented; they remain contextual narrative only.
