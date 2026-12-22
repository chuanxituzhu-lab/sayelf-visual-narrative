# Director craft principles

Load this reference when a request needs story direction, shot design, or a storyboard. Treat published work and interviews as craft evidence, not as style presets. Translate the useful method into the user's brief and the existing VisualSpec and storyboard fields. Do not reproduce a film's exact shot, dialogue, character, plot, or a recognizable combination of signature choices.

Every image or video must communicate one central idea, truth, or realization, directly or metaphorically. A story here means a complete communicable meaning; it does not require plot or multiple shots. For a product or utility image, the idea may be its promise, use, transformation, or relationship. Do not invent a multi-shot plot when one decisive frame can express it.

## One story at any duration

- State the central meaning in one sentence before composing prompts or shots. Keep one governing idea; supporting details may enrich it but should not compete as separate messages.
- For a still, choose one decisive, readable moment and visible evidence (gesture, object, relation, light, space, or metaphor) that carries the meaning without depending on unseen events.
- For video, treat its central meaning and the value it carries as the purpose; changes are the means. Each important action, turn, or transition should advance, reveal, test, or realize it. Keep a causal or legible poetic relation between changes; remove activity that adds no meaning or changes no audience understanding/feeling.
- Let the ending earn or crystallize the meaning through consequence, recognition, or image. Do not tack on a moralizing explanation unless requested. Short duration changes pacing and information density, not the obligation to communicate.
- Keep metaphor and emotional ambiguity when requested. The viewer need not agree on every interpretation, but should be able to sense what the image/video is saying or asking.
- Check: can a viewer restate the central meaning in one sentence after seeing the work? For every important video change, can the director say how it advances, reveals, tests, or realizes that meaning? If not, simplify competing ideas, strengthen the causal relation, or remove the change.

Map this rule onto existing story intent, theme, beat, decisive moment, visible evidence, and storyboard action/transition fields. It adds no schema field and no fixed duration or shot count.

## Shot reasoning

For each proposed story shot, answer these questions internally and expose only the decisions useful to the user:

1. **Purpose:** What changes, becomes known, or should be felt? If the shot adds no distinct beat, information, reaction, or spatial orientation, remove it or merge its function.
2. **Visible evidence:** Which action, object, gesture, relation, or environmental change makes the beat readable without an explanatory adjective?
3. **Audience position:** Whose point of view organizes the frame? What should the audience notice first, and what is deliberately visible, withheld, or discovered later?
4. **Blocking and geography:** Where does the action start and end? Track gaze, hand/contact, body orientation, entrances/exits, distance, occlusion, and screen direction. Keep spatial continuity clear; reset only the location rules that truly change when the story moves elsewhere.
5. **Camera and light:** Choose framing, height, angle, focal-length tendency, movement, focus, and light because of the first four answers. A camera move needs a story or performance trigger and a readable endpoint. A still frame is a valid choice when movement adds no meaning.
6. **Rhythm and transition:** Set shot duration and the handoff to the next beat from action, emotion, and information. Use a repeated gesture, movement, environmental sound, music, or silence only when it carries meaning or continuity. Do not prescribe a fixed number of shots, lens, transition, or sound cue.

These decisions map onto existing fields: story intent and decisive moment; visible action/performance/evidence; composition and camera; continuity; and storyboard frame role, duration, transition, and audio. This reference does not add schema fields.

## Transferable lessons from directors and craft sources

- **Alfred Hitchcock — attention and visual emphasis.** Use framing, reactions, selected details, and sound to guide attention and let the audience feel a situation from inside it. Keep the story legible; reserve concealment for a deliberate point of view or suspense goal. Use color economically when it directs attention or adds meaning.
- **Akira Kurosawa — previsualize the whole event.** A storyboard decision joins place, character psychology, movement, camera angle, light, costume, and props. Treat a frame as a complete relationship between people and environment, not as a camera label.
- **Bong Joon-ho — make space playable and meaningful.** Design pathways, levels, sightlines, hiding places, and obstructions around blocking and relationships. Let location geometry support social or emotional meaning while keeping geography understandable.
- **Wong Kar-wai — let time and small behavior carry feeling.** A glance, gesture, prop, or unchanged place can carry memory or absence. Visualize a direction, then adapt to the real location and performance; use pacing, movement, and stillness to shape the emotional duration.
- **Christopher Nolan — control point of view and information.** Decide what the audience knows when. Suspense requires precise visual facts and clear cause-and-effect; complexity should serve the intended viewpoint rather than obscure basic action.
- **American Society of Cinematographers craft guidance — motivate camera from blocking.** Watch the action and actor movement before locking the camera. Use camera height, distance, geography, and movement to connect audience feeling to the scene; revise a plan when blocking reveals a clearer choice.

## Application guardrails

- Let the user's requested genre, tone, format, platform, and references govern the result. A director's work is an example to study, never a replacement for those choices.
- Blend principles only when they serve the same intent; do not stack stylistic signatures from several directors.
- Keep product and character identity anchors stable. Let scene, lighting, camera, and action change when the narrative changes them.
- Prefer one strong visual decision over a list of cinematic adjectives. Keep rationale short and tied to an observable result.
- Separate source observation from interpretation: a film demonstrates a choice; the proposed rule is a transferable hypothesis, not a universal law or a guarantee of audience response.

## Sources

- Alfred Hitchcock, [“My Own Methods,” *Sight and Sound* / BFI](https://www.bfi.org.uk/sight-and-sound/features/alfred-hitchcock-my-own-methods) — first-person discussion of audience attention, visual details, reaction, and economical color.
- Akira Kurosawa, storyboard exhibition notes, [Pera Museum](https://peramuseum.org/Exhibition/Akira-Kurosawa-Drawings/107) — describes combining location, psychology, movement, camera angle, light, costume, and props in storyboards.
- Bong Joon-ho, [interview on the themes and craft of *Parasite*](https://www.rogerebert.com/interviews/bong-joon-ho-on-the-themes-and-crafts-of-his-must-see-film-parasite); [Variety, “Living Spaces Spin a Story in Themselves”](https://feature.variety.com/parasitefyc/living-spaces-spin-a-story-in-themselves) — space, pathways, set layout, and blocking as parts of the story.
- Wong Kar-wai, [interview on *Chungking Express*, *Sight and Sound* / BFI](https://www.bfi.org.uk/sight-and-sound/features/poet-time-wong-kar-wai-chungking-express) — visualization, adapting during production, time, setting, and the meaning of unchanged objects.
- Christopher Nolan, [*A Life in Pictures*, BAFTA](https://www.bafta.org/media-centre/press-releases/a-life-in-pictures-christopher-nolan) — point of view, information timing, visual suspense, and clarity.
- [“Where Do You Put the Camera?”, American Society of Cinematographers](https://theasc.com/post/shot-craft/where-do-you-put-the-camera/) — blocking, geography, audience feeling, and motivated camera position/movement.

## Open-source comparison

- [`beyondtahir/beyondsumi`](https://github.com/beyondtahir/beyondsumi) uses a compact per-shot purpose/framing/acting/camera/sound structure. Reuse the economy of a shot rationale, not its animation-specific drawing-rate rules.
- [`62656456/ai-film-skills`](https://github.com/62656456/ai-film-skills) separates the main director instructions from detailed references. Reuse progressive disclosure, not its broader production and package workflow.
- [`MatsuriMW/aigc-skills-and-agents`](https://github.com/MatsuriMW/aigc-skills-and-agents) provides an extensive cinematic-director framework. Its scope exceeds this Skill's intent-to-VisualSpec boundary; no workflow or style catalog is imported.
