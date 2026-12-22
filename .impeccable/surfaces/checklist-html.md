---
version: 1
slug: "checklist-html"
primary_target: "checklist.html"
related_targets: []
---

# Surface brief: checklist.html

- Scope: whole page redesign (replacement visual world). Content, data, logic unchanged.
- Mode: Operate. Users tick items while working in SiTECH 3D on a PC; page sits in a narrow window or second monitor (~480–900px).
- Audience: Vietnamese data creators (作成者) + Japanese checkers (メイン・補助).
- Constraints: keep JA verbatim + VI rewrite; roles BẠN LÀM / NGƯỜI KT LÀM; status 〇/差異有/要相談/-; 対象外; localStorage; only-me filter; single static file + local fonts.

## Direction contract

THESIS: The checklist is a Memphis Milano showroom at opening hour: each work step is an object on its own laminate plinth, and the color of the plinth says whose turn it is. Refuses the grey SaaS task list with left-border accents.

OWN-WORLD: Morning ground of pale lilac-white (#F2F0F8) lit like a gallery; Abet-laminate colors at full chroma: flamingo pink, butter yellow, pool blue, mint, with black ink lines (2px) and Bacterio squiggle / confetti-dot laminate patterns as authored SVG. Creator steps stand on mint-and-squiggle plinths, checker steps on pink-and-dot plinths. Display voice Unbounded (wide geometric); body Be Vietnam Pro; Japanese in system Yu Gothic UI/Meiryo.

STORY: Visitor sees overall progress, finds the first open step (auto-opened), sees at a glance BẠN LÀM vs NGƯỜI KT LÀM by plinth color + tag, ticks items in one click, marks 対象外, and in 図面照査 sets a status per item.

FIRST VIEWPORT: Sticky header slab: title in Unbounded, progress as a black-outlined track filled with yellow squiggle laminate, filter toggle + two buttons. Below, a legend made of the two plinth swatches, then Phase 1 heading with a large geometric glyph (circle/triangle/arch) and the first step card open.

FORM: Pinned whole by the user ("Memphis Milano Showroom Morning") on an existing fixed checklist structure. seed: none (pinned) "dùng .impeccable skill remake UI Memphis Milano Showroom Morning"

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: ticking an item pops a small geometric confetti shape (Memphis triangle/squiggle) from the checkbox, 200ms; step number glyph fills with color when the step completes.
