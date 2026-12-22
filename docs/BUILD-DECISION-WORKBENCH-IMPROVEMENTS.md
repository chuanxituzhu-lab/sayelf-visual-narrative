# Build Decision Record · Workbench Improvements

- **Real task:** Improve story planning clarity, per-shot editability, and restart recovery in the existing visual-director workflow.
- **Closest solutions:** Existing planner, dual-output contract, browser draft and media adapter; GitHub patterns from AI Visual Director (confirmed state), Story2Video (versioned scenes), OpenSlop (dependency/stale state), and local Storyboard (project-local assets).
- **Step 0:** Improve — build only where measured gaps exist; reuse current contracts and providers.
- **Execution Verdict:** GO — bounded local-only changes, success evidence and rollback are specified below.
- **Measurable difference:** Every plan will report deterministic beat/length/platform inputs; every storyboard image prompt stays editable and paired to its video shot; local projects and media jobs remain readable after API restart.
- **Success evidence:** Focused tests for beat budget explanations, paired edit propagation/stale status, and restart-safe job/project persistence; existing suite remains green.
- **Minimum Core:** Improve planner → preserve stable shot IDs → editable paired cards → persist project/job state locally.
- **Plugin boundaries:** Provider and visual-skill interfaces stay unchanged; local persistence wraps runtime state and does not own provider credentials.
- **Local-first:** Project metadata, prompts, job state and locally returned media assets stay in `data/`; external transfer occurs only through an explicitly configured, selected provider.
- **Data classification:** Existing source code `Public`; user creative content and prompts `Unknown` until locally stored, retained locally only; provider payloads are sent only through user-configured providers.
- **Public release:** No publication in this task. Local changes only; no stage/push.
- **External transfer:** GitHub browsing already used for public repository documentation; no user data transmitted. No further egress.
- **State/check rule:** Writes are atomic; schema-versioned project/job files are loaded at service startup; no polling loop added.
- **Epistemic labels:** Input text and user-selected settings are observations; beat counts and shot budgets are deterministic derivations; platform guidance is heuristic, not platform fact; provider job states are observations from the configured provider.
- **Evolution/rollback:** Keep API contracts backward compatible, store versioned records, and rollback by restoring this commit or deleting generated local state files after stopping the server.
- **WebUI:** Required — directly edits shot plans and presents status/recovery, within the existing workflow.
- **Simplest implementation:** Native Node.js filesystem JSON records and existing browser modules; no dependencies or framework change.
- **Explicitly not building:** General node graph, multi-agent framework, public sync/account service, automatic provider discovery, cloud storage, or guaranteed platform optimization.

## Follow-up change · narrative-led camera decisions

- **Real task:** Distill the supplied photography advice into per-shot, editable camera guidance that serves narrative evidence rather than imposing universal focal-length rules.
- **Closest capability:** Existing planner already allocates adaptive shots; both built-in Skills already emit camera instructions; paired image/video prompts already share each shot's camera text.
- **Step 0:** Improve — the planner had no explicit rationale linking framing to story role/action, despite existing camera fields and editing.
- **Execution Verdict:** GO — local deterministic heuristics, no dependency or data-flow change.
- **Measurable difference:** Every planned shot gets a structured single focal length, framing, camera height/angle, movement, match cues and rationale; close-action stories use detail framing for the decisive beat, open spaces get wider establishing choices, and low subjects get a lower viewpoint. Both prompt outputs receive the same matched camera decision; values remain editable defaults.
- **Success evidence:** Focused planner assertions plus the existing end-to-end dual-output test confirm camera rationale appears in both paired image prompts and storyboard shots; full test suite remains green.
- **Minimum Core:** Add camera direction to the existing plan and consume it in the two existing Skill adapters.
- **Not built:** No fixed shot count, mandatory lens, new UI controls, external platform claims, image upload, or public release.

## Follow-up change · customer-facing workbench

- **Real task:** Make the primary workflow show user input, visual output, intent fit, and explicitly recorded client feedback; keep directing phases and technical checks out of the main path.
- **Closest capability:** Existing creation form, media preview, prompt package, local draft, and harness conversation; common Agent workbenches use collapsible navigation and a persistent output area.
- **Step 0:** Improve — reuse the current WebUI and local state; simplify labels/actions and progressively disclose technical details.
- **Execution Verdict:** GO — three-column desktop workspace with collapsible left navigation, media/feedback in the right pane, and conversation below; narrow layouts stack for use.
- **Measurable difference:** User can reach create/results/session from three navigation items; gate and compile controls require opening “More actions”; intent-fit and client-feedback selections persist locally per current creative spec. Client preference is never inferred.
- **Success evidence:** `node --check interfaces/api/web/app.js`; `git diff --check`; inspect selectors and responsive CSS. API starts on 4175; visual browser check is blocked by the in-app browser timing out on local loopback.
- **Minimum Core:** Existing HTML, CSS, and browser JS only. Feedback is a localStorage record keyed to a stable hash of the current spec.
- **Plugin boundaries:** No changes to Skill/provider/MCP interfaces.
- **Local-first:** Drafts and review choices remain on the device; no remote service or account added.
- **Data classification:** Source changes are Public; user creative text remains local and is not included in this update.
- **Public release:** No GitHub publication in this task.
- **External transfer:** No user content or feedback sent externally.
- **State/check rule:** Feedback is self-reported, browser-local, and stored by creative spec; no automatic customer sentiment classification.
- **Epistemic labels:** User-fit and client-feedback button choices are observations; no customer preference is presented without a user selection.
- **Evolution/rollback:** Revert the three WebUI files; previous navigation can be restored from Git history.
- **WebUI:** Required — the task is the user-visible workbench itself.
- **Simplest implementation:** Existing DOM event handling and CSS; no package or dependency changes.
- **Explicitly not building:** Accounts, remote feedback collection, inferred client sentiment, a new workflow engine, or GitHub publication.

## Follow-up change · local material and resource libraries

- **Real task:** Let a creator browse imported/generated media and reuse saved visual resources without repeatedly entering the same identity, product, style, or scene details.
- **Closest local capability:** `core/media/runtime.mjs` already persists generated assets beneath the Git-ignored `data/media/`; browser draft state already uses local storage. No existing local project provides this combined library flow.
- **Closest open-source patterns:** [Material Workbench](https://github.com/mirror4869/material-workbench) separates file metadata from source files and keeps indexing local; [Character Anchor Skill](https://github.com/hechucaixuanzhi/character-anchor-skill) treats character references as reusable, versionable anchors; [book-to-screen](https://github.com/Roland7869/book-to-screen) uses reusable character sheets and prompt blocks. Reuse those local-first and structured-resource patterns without introducing their larger application stacks.
- **Step 0:** Improve — generated media is stored but not browsable, and character/product/style/scene fields cannot be saved as reusable profiles.
- **Execution Verdict:** GO — extend the current media runtime and workbench; no new dependency or external service.
- **Principle profile:** P01, P03, P07, P08, P15, and P16 `mandatory`; P12 `conditional` for local media handling; P17 `not_applicable` because this extends the existing workbench without a major information-architecture redesign.
- **Measurable difference:** Imported and generated media are browsable in one local library; four resource types (character, product, visual style, scene) can be saved and applied to the current creative form.
- **Success evidence:** Focused runtime test covers import, list, restart persistence, and unsupported MIME rejection; API check confirms the configured upload limit returns HTTP 413; browser check confirms the two library views display independently. Browser file selection, preview/download, and save/apply interactions were not exercised with user data.
- **Minimum Core:** Add asset enumeration and bounded local import to the current media runtime; add two workspace views; store resource profiles in browser local storage and map them to existing form fields.
- **Plugin boundaries:** Keep storage and UI inside the existing application. No changes to visual Skill, media-provider, MCP, or Harness contracts.
- **Local-first boundary:** Imported files are copied into the Git-ignored `data/media/` directory; the original file is left in place. Resource profiles stay in browser local storage. Nothing is sent to a model/provider unless a later explicit generation flow chooses to use it.
- **Data classification:** Imported media and saved profiles are `Unknown` user data; keep them local. Source code and this decision record are project artifacts.
- **GitHub/public release:** Blocked for user data; no commit or push in this task. Review the source diff only; `data/` remains ignored.
- **External transfer:** None. Public GitHub pages were consulted only for public design patterns; no local user content was sent.
- **State/check rule:** Asset metadata and bytes persist in the existing local media runtime; resource profiles use a versioned local-storage key. No polling. Library refresh follows an import or completed generation.
- **Epistemic labels:** Asset file/type/date are stored observations; generated/imported source is explicit metadata; resource fields are user-authored records, not inferred facts.
- **Evolution/rollback:** Bump app/package version to 0.5.0. Revert the feature files to restore the prior UI; leave existing local media untouched.
- **WebUI:** Required — creators need visual preview, import, and one-click reuse.
- **Simplest implementation:** Existing Node HTTP API, filesystem persistence, HTML/CSS/JS, and `localStorage`; no new package.
- **Explicitly not building:** Cloud sync/sharing, semantic search, automatic tags, deduplication, destructive asset deletion, prompt marketplace, or automatic upload of local assets to providers.

## Follow-up change · left creation rail and right result workspace

- **Real task:** Reorganize the workbench so creation settings, materials, and reusable resources live in a collapsible left rail; the right side is reserved for generated media and review, with the AI session at the bottom.
- **Closest solutions:** Current local UI has a collapsible navigation rail, a wide central form, and a narrow result/session pane. OpenAI Codex and Claude Code desktop use persistent navigation/session areas with a large work surface; BeatDesign groups Canvas, Assets, and Editor around a shared project. References: [OpenAI Codex and ChatGPT desktop workflows](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt), [Claude Code desktop redesign](https://claude.com/resources/articles/claude-code-desktop-redesign), and [BeatDesign](https://github.com/BeatAPI/BeatDesign) (release notes identify v0.2.5, 2026-10-22).
- **Innovation Gate:** Improve — the app already has the form, collapsible navigation, libraries, preview, and chat; the validated gap is where those existing elements sit and how much room the result receives. P17 applies; reuse only the persistent navigation, distinct work area, and input-to-review rhythm. Do not copy branding or domain/provider behavior.
- **Measurable difference:** On desktop, creation is contained in a 340–400 px left rail with four independently collapsible setting groups; the right work area receives the remaining width (at least 60% at 1280 px and above), and the session remains anchored below the preview/results. The current center form and three-column layout are removed.
- **Success evidence:** Browser screenshots confirm the desktop two-column hierarchy, menu collapse/expand, generation-setting disclosure, both library views, usable preview width, and visible bottom session. The existing responsive breakpoints were source-reviewed; a narrow-viewport browser capture was unavailable. DOM IDs/listeners are preserved; run `node --check` on changed JavaScript and `git diff --check`. No user creative data is needed.
- **Minimum Core:** Move the existing form and library views into the left workspace rail; use native `<details>` groups for progressive disclosure; give the existing inspector/output and conversation the full right column. Keep all input IDs and application handlers.
- **Plugin boundaries:** No changes to Skills, API/MCP, provider contracts, or harness integration.
- **Local-first boundary:** No data-flow change; drafts, library assets, resources, and feedback remain in their current local stores. Do not transmit user creative content.
- **Data classification:** Source and UI copy are `Public`; user prompts and media remain `Unknown` and local. This decision record contains no user prompt/media.
- **GitHub/public release:** No commit or publication in this task. Any later release requires a separate staged-diff and artifact review.
- **External transfer:** Public reference pages were consulted; no local project/user data was sent. No other external transfer.
- **State/check rule:** Preserve existing local draft, output, asset, resource, and feedback state. Do not add timers, migration, or background state.
- **Epistemic labels:** Layout measurements and page behavior are observations; reference patterns are observations from cited product docs/repository; no claim that a layout guarantees user preference or conversion.
- **Evolution/rollback:** Bump the app/package version to 0.6.0. Revert only this UI follow-up to restore the prior structure; retain local `data/` and browser storage.
- **WebUI:** Required — this request is specifically about the user-facing workspace layout.
- **Simplest implementation:** Existing semantic HTML, CSS Grid/Flexbox, native disclosure controls, and existing browser JavaScript. No dependencies or new framework.
- **Explicitly not building:** New creation features, changes to prompt/shot logic, cloud storage, additional AI integrations, user accounts, or GitHub publication.

## Follow-up change · clean Agent-style workbench

- **Real task:** Reduce visible WebUI chrome and technical detail to match the clear hierarchy in the supplied Agent workbench references while keeping the established left creation/library rail, right generated result stage, and bottom session.
- **Closest solutions:** The current local UI is already two-panel but still exposes five navigation actions, API/draft/version status, quality Gate terminology, and all Harness controls at once. Current reference patterns: [OpenAI Codex desktop navigation and history](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt), [Claude Code desktop session sidebar and flexible work surface](https://claude.com/resources/articles/claude-code-desktop-redesign), and [BeatDesign’s local Assets/Canvas/Editor workspace](https://github.com/BeatAPI/BeatDesign). Reuse hierarchy and progressive disclosure only; retain Sayelf’s lime accent and image/storyboard workflow.
- **Innovation Gate:** Improve — consolidate the existing design by removing redundant navigation and hiding technical controls until requested. No new feature or workflow engine.
- **Principle profile:** P01, P03, P07, P08, P15, P16, and P17 `mandatory`; P17 evidence is the three cited current product/repository references. API/provider flow and local storage are not changed.
- **Measurable difference:** Reduce visible primary navigation from five items to three (Create, Assets, Resources); hide API/draft/version chrome and quality diagnostics from the ordinary view while preserving internal generation checks; keep Harness/provider controls behind a native disclosure; give the right result stage 75% of a 1280 px desktop viewport; leave the preview and session composer visible in the ordinary view.
- **Success evidence:** Desktop browser check confirms a three-item sidebar, collapsed and expanded navigation, uncluttered preview/result stage, visible bottom session composer, working creation navigation, and reachable Harness controls inside a collapsed disclosure. Preserve all existing form and event IDs; check JS syntax, ID uniqueness, and `git diff --check`. Responsive breakpoints are source-reviewed; no separate narrow-viewport capture.
- **Minimum Core:** Simplify the existing header and navigation; retain the creation panel and media outputs; move current collaboration settings into one collapsed native `<details>` panel and hide the quality diagnostics panel from the ordinary view while preserving internal generation checks. Keep the session composer visible.
- **Plugin boundaries:** No changes to Skill, API, MCP, media provider, or Harness contracts.
- **Local-first boundary:** No change to draft, feedback, resource, asset, or provider data flow. Do not transmit prompts or media.
- **Data classification:** Changed source and UI copy are `Public`; user prompts, imported media, and local profiles remain `Unknown` and local.
- **GitHub/public release:** No commit or push in this task. A later public release requires a staged diff and release-artifact review.
- **External transfer:** Public product/reference pages were consulted; no local project or user data was sent.
- **State/check rule:** Preserve current local/browser state and input IDs; no new persistence, background work, or migration.
- **Epistemic labels:** Reference patterns are sourced observations; visible information-count change is measurable; claims about preference, adoption, or conversion are not made.
- **Evolution/rollback:** Bump the app/package version to 0.7.0. Revert this follow-up UI slice to restore v0.6.0 presentation without touching user media or browser storage.
- **WebUI:** Required — the requested deliverable is the customer-facing workbench.
- **Simplest implementation:** Existing HTML/CSS/browser JavaScript and native disclosure controls; no dependency or framework change.
- **Explicitly not building:** A chat-history database, new project model, white-theme redesign, new generation capability, provider setup wizard, or public release.

## Follow-up change · director craft principles

- **Real task:** Enrich the reusable Visual Narrative Director Skill with transferable methods distilled from acclaimed directors' interviews and works so each image or shot decision better connects story intent, audience attention, performance, space, camera, and rhythm.
- **Closest local capability:** Root `SKILL.md` and `skills/visual-narrative-director/SKILL.md` already define decisive moments, visible evidence, blocking, eyeline, camera, continuity, and quality gates. Existing plugins keep their own visual language. The missing piece is a compact decision method that connects these fields and adapts them to non-story images.
- **Closest open-source patterns:** GitHub `beyondtahir/beyondsumi` uses a concise per-shot card (purpose, framing, acting, camera, sound); `62656456/ai-film-skills` separates task instructions and supporting references; `MatsuriMW/aigc-skills-and-agents` offers a larger cinematic-director framework. Reuse the small per-shot rationale and progressive disclosure; do not import the larger workflow, style presets, or production assumptions.
- **Research basis:** Hitchcock's first-person Sight and Sound essay on directing audience attention and visual detail; Kurosawa's storyboard method as presented by Pera Museum; Bong Joon-ho's spatial blocking and production-design discussion in RogerEbert.com/Variety; Wong Kar-wai's first-person BFI interview about visualization, adaptation, time, and place; BAFTA's Nolan interview on point of view and visual suspense; ASC craft guidance on camera placement, blocking, geography, and motivated movement.
- **Step 0:** Improve — preserve current VisualSpec and gates, add evidence-backed shot reasoning and an optional reference; the existing schema and runtime remain sufficient.
- **Execution Verdict:** GO — sources and local extension points are identified, and the change is documentation-only with public sources and no user data.
- **Principle profile:** P01, P06, P08, and P16 `mandatory`; P03 `not_applicable` because no product data flow changes; P07, P12, P15, and P17 `not_applicable` because no interface, media rendering, code, or workbench structure changes.
- **Measurable difference:** For story and storyboard work, the director can justify each retained shot through a concise chain of narrative purpose → visible evidence → audience point of view/information → blocking and spatial geography → motivated camera/light → rhythm or transition. Apply only relevant checks to single product/utility images; preserve adaptive shot counts and existing VisualSpec fields.
- **Success evidence:** Research links are recorded in the reference; the Skill entrypoints link to it only for shot/story direction; Skill validation and manual review cover a utility image, a single decisive story frame, and a multi-space sequence. No named-director style imitation or new schema fields are introduced.
- **Minimum Core:** Add one focused `director-craft-principles` reference and link it from the two existing director Skill entrypoints. Update Skill and package version notes only.
- **Plugin boundaries:** No runtime, provider, API/MCP, VisualSpec, prompt schema, registered example Skill, or shot-planner changes.
- **Local-first boundary:** Only public research and public source text enter the repository; no prompts, media, credentials, or other local user data are used.
- **Data classification:** Skill text, decision record, and source links are `Public`; user creative material remains `Unknown` and outside this change.
- **GitHub/public release:** Publish the public Skill/reference/docs change after reviewing the staged diff and checking all linked references. Existing authorization permits direct push during Work mode.
- **External transfer:** Public Skill documentation and citations go to the named public GitHub repository; no user content or local files are included.
- **State/check rule:** No background process or new persistence. Revisit the guidance if source links break, the VisualSpec fields change, or repeated use shows the checklist forcing irrelevant detail.
- **Epistemic labels:** Director statements and published works are sourced observations; the extracted guidance is an inference and a design recommendation, not a universal law or guarantee of quality.
- **Evolution/rollback:** Bump the Skill to 0.2.0, plugin manifest to 0.5.0, and package to 0.8.0. Revert the reference, entrypoint links, release notes, and BDR section to restore the previous behavior; keep the installed local Skill synchronized with the repository.
- **WebUI:** Not required — the task changes Skill reasoning, not the user interface.
- **Simplest implementation:** Markdown-only reference and entrypoint edits; no dependency or code changes.
- **Explicitly not building:** Director imitation presets, shot copying, a fixed number of shots, new required prompt fields, film-production management, model calls, or media generation.

## Follow-up change · one story at any duration

- **Real task:** Make the director Skill ensure that every image or video communicates one central idea or truth, explicitly or metaphorically, regardless of duration.
- **Closest local solutions:** The existing VisualSpec already has story intent, theme, beat, decisive moment, and visible evidence; Dual Output already shares one Narrative Core between an image keyframe and video storyboard. The latest GitHub search returned no precise replacement; prior ecosystem review found concise per-shot purpose structures in `beyondsumi` and director guidance split into reference material in `ai-film-skills`.
- **Step 0:** Improve — strengthen the meaning rule across all deliverables while reusing existing decision fields and outputs.
- **Principle profile:** P01, P02, P03, P06, P07, P08, P15, and P16 `mandatory` (scope, plugin boundary, local-first handling, evidence, WebUI decision, public-release/data sovereignty, deterministic validation, and delivery/rollback); P09–P14 and P17 `not_applicable` because no rendering, model, Harness, or workbench change occurs.
- **Decision:** A still tells one complete story through a readable moment; video uses action and change to reveal or deepen the same central meaning. Product/utility images communicate a promise, use, transformation, or relationship without needing a multi-shot plot.
- **Measurable difference:** Each image/video plan starts from one sentence of central meaning; every still has visible evidence for it, and every video beat serves, reveals, or deepens it. Duration and shot count remain adaptive.
- **Success evidence:** Skill instructions make the rule mandatory, cover metaphor and product imagery, and map it to existing VisualSpec/storyboard fields. Quick Skill validation and manifest/path checks pass; no schema or image/story planning behavior changes.
- **Minimum Core:** Update the two director Skill entrypoints, craft reference, release notes, and decision record; bump Skill to 0.3.0, plugin to 0.6.0, and package/service to 0.9.0.
- **Plugin boundaries:** No new plugin or capability; visual meaning remains in the Director Skill and no field is added to the Core contract.
- **Local-first boundary:** The principle is user-provided and stored as public Skill text. No creative prompt, generated media, local asset, or credential is included.
- **Data classification:** Changed Markdown, package metadata, and service version strings are `Public`; user-supplied project content remains `Unknown` and excluded.
- **GitHub/public release:** Push only after reviewing the staged diff, checking secret/path leakage, validating Skills and manifests, and confirming the exact public patch.
- **State/check rule:** No new persisted state. Revisit if an existing VisualSpec field cannot hold the central meaning or examples show forced/ambiguous messaging.
- **Epistemic labels:** This is a user-stated creative principle and a design rule, not a claim that all viewers interpret a work identically or that a one-sentence reading guarantees quality.
- **Evolution/rollback:** Revert this change to return to v0.8.0 guidance; the installed Skill stays synchronized with the repository.
- **WebUI:** Not required — this change updates director reasoning only.
- **Simplest implementation:** Markdown guidance plus release metadata; reuse existing VisualSpec fields and leave code behavior unchanged.
- **Explicitly not building:** A new narrative schema, plot requirement for still images, fixed duration/shot count, interpretation scoring, or automatic story generation.

## Follow-up change · make video change serve the core meaning

- **Real task:** Clarify that a complete video's central meaning and the value it carries define its purpose; changing events, actions, and transitions are means used to express or realize it.
- **Closest local solutions:** The v0.9.0 Skill already requires one central meaning and says video beats serve, reveal, or deepen it; the craft reference already connects shot purpose to visible evidence. The gap is explicit causal alignment and a meaningful ending.
- **Step 0:** Improve — make the existing rule more testable without adding a new narrative model.
- **Closest ecosystem:** The targeted GitHub search returned no precise match. The prior review's compact per-shot purpose pattern in `beyondsumi` remains relevant; existing VisualSpec story intent/beat/action/transition fields are sufficient.
- **Principle profile:** P01, P02, P03, P06, P07, P08, P15, and P16 `mandatory`; P09–P14 and P17 `not_applicable` because no rendering, model, Harness, or workbench change occurs.
- **Measurable difference:** Every important video action, turn, or transition must advance, reveal, test, or realize the central meaning; the ending must earn or crystallize it. Changes with no effect on meaning or audience understanding/feeling are removed or combined. Metaphor remains valid and no moralizing caption is required.
- **Success evidence:** Both Skill entrypoints and the craft reference state the purpose/means relation and provide a beat-level check. Skill validators, version/manifest checks, and staged public-diff review pass.
- **Minimum Core:** Update root/nested Skill guidance, the craft reference, release notes, and this decision record. Bump Skill to 0.4.0, plugin to 0.7.0, and package/service to 0.10.0.
- **Plugin boundaries:** No new plugin or contract field; the director Skill expresses this meaning rule through existing story/action/transition fields.
- **Local-first boundary:** Only user-supplied creative guidance is written as public documentation; no private prompt, media, or asset is introduced.
- **Data classification:** Changed Skills/docs/metadata are `Public`; any customer creative input remains `Unknown` and excluded from the repository patch.
- **GitHub/public release:** Push after reviewing the staged diff, checking for credentials and local paths, and verifying the exact commit; prior Work-mode authorization for direct pushes applies.
- **State/check rule:** No new state or persistence. Revisit if the causal test suppresses a deliberate poetic/abstract sequence; in that case retain it only when its meaningful relation is made legible.
- **Epistemic labels:** The purpose/means model is a distilled design rule from the user's principle, not a guarantee of one identical viewer interpretation.
- **Evolution/rollback:** Revert this follow-up to restore v0.9.0 Skill wording and metadata.
- **WebUI:** Not required — the work changes director reasoning only.
- **Simplest implementation:** Strengthen Markdown decision checks and release metadata; no runtime logic or dependencies.
- **Explicitly not building:** Fixed beat templates, mandatory linear causality, moral captions, new schema fields, or audience-response prediction.
