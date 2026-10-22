# Lume landing page: redesign notes

Direction: The page is the object (seed 1115874490). Type: Young Serif / Source Serif 4. Colour: sheet and biro.
No redraws. Corners rounded throughout (user preference), not the square default.

## Idea
On this page, the paperwork that ships with a hand-built Lume One (its calibration card, its manual, its
specification sheet) becomes a stack of tabbed folders on a dark desk: each section is one folder, and the
front folder carries the calibration card with every shutter speed measured.

Live thing: the rangefinder. A real 1890s Kyoto street in the finder, framelines for 35/50/90 mm, and a
focus ring (slider or drag) that slides the ghost image in the patch until it merges at 4 m.

## Before (inspect into .taste-skill/before)
13 FAIL: eyebrow, monospace, micro labels, gradients, hairlines, outlined boxes, white-on-white CTA heading,
14px body, 3 pictures, broken logo images, off-centre at 768, blank gap, 3-line headline on phones.
Also removed: the "Trusted by photographers worldwide" logo wall (real brands, invented endorsement).
Original sources backed up in .taste-skill/before-src/ (they were not committed to git).

## After
inspect.mjs: 0 FAIL at 1440, 768, 390. 1 WARN ragged-edges, defended: the text sits on cards and sheets
inset inside the folders, so it starts at several edges by design.

## Critique, final round
Seen in one second: "Lume One" over a stack of coloured index-tab folders.
Layout words by section: hero=folder stack / camera=drawing + card / focusing=square plate split /
specs=menu sheet + preview / kyoto=letter + loop + photo grid / price=menu list / questions=index cards +
aside / waitlist=tile row / footer=name first
Scores: design 8 · usability 8 · creativity 8.5 · content 7.5 → overall 8.0
Caps applied: none
Still short:
1. No product photography; the camera is drawn (front, top, dial, finder, mount). Photograph the camera.
2. About, Journal and Contact pages only picked up the new nav, footer and typefaces; their bodies keep
   the old styling (grey text, monospace dates).
3. The waitlist form is not wired to a backend (as before): it logs to the console.

## Material layer (user: "add skeuomorphism"; "Kyoto around 1890 looks bad, 4 colours")
src/app/skeuo.css: leather desk, paper grain on every folder and sheet, folders casting shadows, raised
pressable buttons, chrome frameline toggles, a knurled lens ring with a chrome focusing tab, the finder set
in a leatherette body with a chrome rim and glass glare, a paper clip on the calibration card, tape on the
spec drawing, album mounts with photo corners for every print (one colour, typed captions), ruled index
cards for the questions. House rules shadow, gradient, button-fx and text-shadow are allowed on purpose:
inspect with --allow shadow,gradient,button-fx,text-shadow. Result: 0 FAIL, 2 WARN (paper white read as
cream; ragged edges from inset sheets).

## Sound, haptics and a modern finish (user: "add sound and haptic feedback"; "shadows and gradients look old")
src/lib/feedback.ts synthesises every sound with Web Audio (press, toggle, focus-ring detent, sharp-focus
snap, paper, shutter) and pairs each with a vibration (navigator.vibrate; the iOS 18 switch trick on
iPhone). src/components/feedback-root.tsx plays the sound of any element marked data-fx. The nav carries
a "Sound on/off" switch, remembered in localStorage, that turns off sound and touch together.
skeuo.css rewritten: no gloss bands, chrome or text shadows; diffuse layered shadows, button shadows
tinted with the button's colour, a soft inner glow on the blue and charcoal fields, a matte desk with a
light from above, a segmented frameline control, a graphite focus ring with a satin tab.

## Focus ring: no more sticking, and a slide sound (user report: "gets stuck while sliding")
Causes: (1) on browsers without navigator.vibrate (Firefox, desktop Safari) the iOS haptic fallback clicked
a hidden switch on every detent and could take focus from the slider mid-drag; it now runs only on touch
screens. (2) every step re-rendered the section and repainted the blended ghost layer; the ring is now an
uncontrolled input, the ghost moves by direct style writes (will-change), and React re-renders only when the
readout's words change. Tested: three fast sweeps at 1920x1080 with real mouse input, thumb never lagged.
Slide sound: a looping band-passed noise (the helicoid's damped friction) whose loudness and brightness follow
the speed of the turn, a dry knurl click every 14 ring units, the existing detents and the sharp-focus snap.
Knurl vibration capped at 16 a second.

## Phones (user report: "on mobile no haptics, no sound, video doesn't play, buttons don't click, slider doesn't scroll")
Cause: the phone opened the dev server at its LAN address (http://192.168.29.101:3000) and Next 16 blocked its
dev connection (/_next/hmr) as cross-origin, so React never hydrated: the page was static HTML. next.config.ts
now lists this machine's own IPv4 addresses in allowedDevOrigins (read from os.networkInterfaces at start).
Also for phones: a finger sounds and vibrates on the tap (click), not on touch-down, so a scroll that starts on a
card is silent and the feedback lands inside the gesture phones require; every tap and key unlocks Web Audio
(resume + one silent sample, for iOS); the iOS switch haptic is a display:none label in <head>, so it can never
take focus; vibration pulses lengthened (many Android motors ignore <5 ms); the ring's friction sound starts on
the first movement and stops after 300 ms of stillness (no reliance on pointerup); the river loop has an H.264
MP4 after the VP9 WebM, and a tap plays it if autoplay is refused (iOS Low Power Mode).
Tested in headless Chromium as a 390x844 touch phone through the LAN address with the real autoplay policy:
hydrates, toggle switches, ring drives readout and ghost, video plays, sound and vibration after the first tap,
a swipe on a card stays silent. Not testable here: a real iPhone (WebKit).

## Specifications drawing follows the scroll (user: "changes the image based on the cursor position, buggy")
Cause: each spec group set the drawing on pointerenter, so a cursor resting on the sheet changed it mid-scroll.
Worse, the re-render rewrote the group's className, which dropped the reveal's .is-in class and sent already
shown groups back to opacity 0 / translateY(26px). Now: on screens >= 1024px the drawing shows the last group
whose top has passed a reading line at 45% of the window (level with the sticky drawing), recomputed once per
frame on scroll and resize. A group's name scrolls it to that line; on phones (drawing above the sheet, not
sticky) it just selects. The dimming of the other groups lives on an inner box, so the revealed element's class
never changes; RevealRoot also sets data-shown, which React never rewrites (the CSS rule for it is in
globals.css; this drive's Turbopack served the old globals.css until a restart, and .is-in still covers it).
Tested at 1024x768, 1440x900 and 1920x1080 with the cursor parked on the sheet: 0 mismatches between the
drawing and the scroll position over 22 wheel steps; clicking a name lands on that group.
