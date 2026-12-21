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
