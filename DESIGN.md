# VLA from scratch

## 1. Teaching principles

The course works like an illustrated construction manual. Start with an instruction the reader
can change. Keep the camera scene fixed and show the arm picking up the object that was named.
Lesson one uses the same three objects to expose the inputs to a policy. Each later lesson
unpacks one idea with short text, a visual explanation and optional technical depth.

- The cover is illustrative. The lab uses recorded measurements and states how they were taken.
- Keep colour and shape consistent. Pair a named object or input with a label, position or symbol.
- Keep the explanation legible in one paused frame. Preserve stills in the initial HTML.
- Reading a lesson records the last visited section in this browser. It makes no claim of completion.
- Retain the existing chapter URLs and section anchors. An unfinished lesson has a short introduction
  linking to its reference material and neighbours.

## 2. Colour tokens

Use the properties in `src/app/globals.css`. Keep the two dark blocks equivalent. The inline
theme script sets the stored choice before paint, defaulting to the system preference. The
theme toggle also updates the browser chrome. Data charts and diagrams read these tokens.

| Role | Light | Dark |
|---|---|---|
| Page | #F9FBFF | #0B1425 |
| Reading surface | #FFFFFF | #111F34 |
| Secondary surface | #EAF0F9 | #1D2D45 |
| Workbench | #E9F3FF | #112440 |
| Main ink | #101E38 | #F2F6FF |
| Secondary ink | #3E506A | #BCCAE0 |
| Captions | #546681 | #9FAEC6 |
| Border | #D4DEED | #2A3C58 |
| Actionable text and controls | #174FDA | #88B7FF |
| Language | #1C51D1 | #8AAFFF |
| Vision | #057368 | #2CC2AE |
| Robot action | #B13C0A | #FF8B4D |
| Current object or value | #FFD43B | #FFD43B |

A red cube, a green cylinder and a blue hex nut retain their object colours in both themes.
A highlight indicates the chosen object. Use the existing success and failure tokens with
words or ticks and crosses. Keep series colours consistent between charts.

## 3. Typography

Manrope sets the wordmark and headings. Atkinson Hyperlegible Next sets prose, controls,
figure captions and data labels. Atkinson Hyperlegible Mono sets code and token sequences.
All fonts are served by the site. Keep body text at 17–18px in lessons, with 1.56 line height.
Display type is closely tracked, with a 94px upper bound on the cover. Aim for 65 characters
per line of lesson text. Use sentence case.

## 4. Layout

The page frame is at most 1360px including safe-area-aware gutters of 16, 24 or 32px. The
64px header remains visible. Below 850px the site links move into a menu. A lesson has its
own contents drawer below 1024px. The course, experiments and gallery use a section menu on
smaller screens. Preserve the scroll padding when adding links.

- The cover is one ice-blue spread. Title and lesson entry sit on the left. The demonstration
  sits on the right with its input above the arm and the selector below. Below 800px the
  example follows the introduction. Keep the targets readable at 320px.
- The illustrated index uses three columns on desktop, two on tablets and compact rows on phones.
- A lesson has a course rail and a reading column. Within a column at least 710px wide,
  explanatory text stays beside its diagram. Stack them on small screens.
- Reading surfaces use clear spacing and a quiet rule. Reserve a frame for a figure or
  interactive exercise. Use a 16px radius on stages, 14px on plates and 10px on controls.

## 5. Components

- `src/components/site/Mark.tsx` draws the blue gripper and cube used in the header and in link previews.
- `src/components/landing/HeroAnimation.tsx` offers three object choices. A fresh object URL
  restarts a motion clip using its cached bytes. The selected object persists in session storage
  for lesson one. Storage is optional.
- `src/components/curriculum/ContinueLesson.tsx` validates the last visited lesson against the
  live course order. Avoid duplicating the first lesson link.
- `src/animations/AnimationFrame.tsx` provides zoom, play, pause, steps, replay and captions.
  `src/figures/kit/FigureFrame.tsx` is for exercises and data. A badge identifies measured,
  computed or schematic content.
- `src/components/lesson/MathSection.tsx` renders formulas with MathML, a symbol legend,
  a metaphor and a worked example. Separate independent equations on narrow screens.
  Leave a keyboard-accessible scroller and hint for formulas too long to fit.
- `src/components/ui/Reveal.tsx` folds longer references, code and tables. Hash links into
  folded sections should reveal their target.

## 6. Motion and imagery

The cover never starts a loop. The initial frame is a responsive still. The selected lift
plays once, on demand. Reduced motion uses stills for every instruction. Lesson diagrams take
turns as they enter the viewport, pause off screen and finish on the result. Direct steps
pause automatic playback. Zooming pauses the diagram and Escape returns it to fit.

All twelve WebP assets in `public/workbench/` were modelled for this site from geometric
primitives and rendered with Mitsuba on the CPU. There are three still poses, three 31-frame
sequences and six module illustrations. The pose calculation keeps the gripper vertical as
the shoulder and elbow move. The clips show the grasp, closure and lift, with the other
objects at rest. Simulator recordings, posters and data in the lab are separate evidence.

## 7. Pages

Start at `/`. The course at `/learn` links to each lesson, followed by case studies,
reference material and setup. The technical chapter is at `/learn/<slug>/full`. The gallery
at `/figures` groups the interactive examples by the questions they answer. The first lab
figure compares saved versions of a single trained policy. More detailed results follow,
with links to `/notes`. The setup page at `/run-it-yourself` separates prerequisites from
commands and their expected results.

## 8. Lab page (`/lab`)

Lead with the training checkpoint comparison, then illustrate pruning with films and
measured outcomes. State the test setup under "How we measured". The sidebar lists the
notebook sections. Each section opens in plain words. The full results include sortable
tables, tolerance curves, success counts and confidence intervals where available. Tables
keep source counts, row permalinks and keyboard sorting. Limit filters to the applicable
task and policy. Mark incomplete runs explicitly.

## 9. Charts

- Reserve the final height from the first paint: a fixed pixel height, or `chartHeight()` with container units for a height that follows the width. Nothing below a figure moves when it hydrates or its data arrives.
- One y-axis; two measures become two aligned panels with a shared crosshair.
- Lines 2px; markers at least 8px, shaped by entity; bars with a 2px gap; gridlines `--grid`; baseline `--border-strong`; ticks 13px `--text-faint`.
- Success rates are a dot with a Wilson whisker and the count beside it; single-seed results say so in the caption.
- A legend for two or more series; up to four also labelled at the line end. Text never wears a series colour.
- Annotations: 1px `--text-faint` leader lines ending in a 3px dot.
- Hover or focus: crosshair and tooltip; arrow keys move along a series.
- Colour follows identity, never selection or order: a run's hue and marker are its policy's (`POLICY_SERIES`).

## 6. Guided maths

Show the scene and a question first. Place the control next to the value it changes, then show
the arithmetic and the consequence for the robot. Follow with the general formula, symbol key
and worked example. Readers can reveal one line at a time or show the whole example in place.
The example keeps its original numbers so readers can compare it with a changed setting.
