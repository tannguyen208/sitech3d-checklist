# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Vietnamese data creators (作成者) who build civil-works 3D construction data in SiTECH 3D, plus the Japanese checkers (メイン・補助) who review their work. Creators keep the checklist open on a PC screen next to SiTECH 3D (often a narrow window or second monitor) and tick items as they work through each step.

## Product Purpose
A bilingual step-by-step checklist derived from two company Excel sheets: 図面照査 (drawing check before data creation) and データチェック (data creation self-check, Steps 1–10). It makes clear which steps the creator does and which the checker does, so nothing is skipped before requesting review. Success: the creator finishes each step's self-check confidently and the checker receives fewer △ (修正) items.

## Operating Context
Used alongside SiTECH 3D and A納図, with plan (平面図), profile (縦断図), cross-section (横断図) and development (展開図) drawings. Workflow per step: 作成 → 自己チェック → 確認依頼, then the checker marks items and the creator fixes △ items.

## Capabilities and Constraints
- Static HTML (`checklist.html`), no build step; data saved per machine in browser IndexedDB as one record (falls back to localStorage if IndexedDB is unavailable).
- Data layers: `assets/checklist-data.js` (default content + schema), `assets/checklist-legacy-text.js` (old default Vietnamese text, for upgrading saved content), `assets/checklist-store.js` (CRUD, persistence, migration, projects, backup, undo, Excel mapping), UI in `checklist.html`.
- Multiple projects (công trình) per machine, each with its own content and progress; switch / create / rename / delete from the folder button.
- Full backup / restore as `.json` (all projects, including custom topics and todos). Excel export only carries what fits the company template.
- Data safety: write conflicts between browser tabs are detected (a stale tab stops saving and asks to reload); save failures show a banner with a backup button; deletes and resets can be undone from a toast.
- "Pending only" filter shows items not yet done or with issues; the copy button builds a plain-text list (issues first, with memos) to paste to the checker.
- Edit mode: add/edit/delete/reorder topics and items; per-item todos. User-created topics are not exported to the Excel templates.
- Drawing-check items use status values 〇 / 差異有 / 要相談 / - (matching the Excel チェック column).
- Data items: checkbox plus 対象外 (not applicable) toggle.
- "Only my tasks" filter hides checker steps.
- Japanese source text must be kept verbatim; Vietnamese is a short rewrite using Vietnamese construction terminology.

## Evidence on Hand
- `000_ベトナム語併記_工事_図面照査_1.xlsx`, `000_ベトナム語併記_工事_データチェック_1.xlsx` (source of all items).

## Product Principles
- Japanese original stays visible; Vietnamese explains, never replaces.
- Always obvious whose turn it is (BẠN LÀM vs NGƯỜI KT LÀM).
- Work-order first: steps follow the sheet's 手順 sequence.
- Fast to scan beside another app; ticking is one click.
