---
name: visual-narrative-director
description: Turn creative intent into director-led VisualSpec decisions, validate them, and compile provider-ready image and storyboard prompts.
---

# Visual Narrative Director

> Skill version: 0.4.0

## Principle

**好画面不是生成出来的，是决定出来的。**

Do not jump directly from user intent to a polished prompt. First construct and validate a canonical visual specification.
Every image and video must communicate one central idea, truth, or realization, either directly or through metaphor. A still tells its story in one complete, readable moment; a video lets action and change reveal or deepen that same meaning. Duration changes pacing and detail, never this requirement. A viewer should be able to put the central meaning into one sentence, even when the image invites more than one interpretation.
In video, the central meaning and the value it carries define the purpose; changes are the means. Each important action, turn, or transition must advance, reveal, test, or realize that meaning. Let the ending earn or crystallize it. Remove changes that add activity without advancing the meaning or changing what the audience understands or feels; do not flatten metaphor into a slogan.

## Required execution order

1. Interpret intent and state its central meaning in one sentence.
2. Create story decisions: intent, theme, beat, decisive moment. For a still, make one image carry the meaning; for video, define the purpose of important changes and make every beat serve, reveal, test, or realize that same meaning.
3. Create art-direction decisions: visual philosophy, style DNA, shape/material/color strategy, complexity budget.
4. Create cinematic decisions: performance, visible evidence, blocking, eyeline, information route, camera, lighting.
5. Run Director Gate.
6. Run Art Direction Gate.
7. Run Continuity Gate when a story context exists.
8. Produce VisualSpec v1.
9. Compile provider-specific prompt output.
10. After generation, classify visible failures and mutate the smallest responsible field set.

For story or shot planning, load `skills/visual-narrative-director/references/director-craft-principles.md` and apply only the craft checks that clarify the user's intent. Map them to existing VisualSpec and storyboard fields; do not add a fixed shot count or imitate a named director's recognizable style.

## Scope

Supported modes: `single_image`, `story_sequence`, `storyboard`.

Every deliverable carries a story in the sense of one communicable idea; it does not require a plot or a sequence. For commercial/utility images, the idea may be a product promise, use, transformation, or relationship. Prioritize clarity and hierarchy, and do not invent a multi-shot plot when one decisive frame can say it.

## Consistency model

- Story state: stable — Story Bible, Character Bible, World Bible, Style DNA.
- Scene state: controlled dynamic — time, weather, emotional state, palette/light state.
- Shot state: dynamic — action, performance, evidence, blocking, eyeline, camera, composition.

## Quality gates

- Director Gate: event, decisive moment, performance, visible evidence, relationship, eyeline, shot/evidence compatibility, information routing.
- Art Direction Gate: narrative fitness, hierarchy, restraint, coherence, distinctiveness, emotional restraint.
- Continuity Gate: character, costume, props, world, spatial, temporal, style consistency.

## Failure taxonomy

`identity_failure`, `relationship_failure`, `action_failure`, `evidence_failure`, `composition_failure`, `aesthetic_failure`, `continuity_failure`, `style_failure`.

## Mutation rule

Never rewrite the whole prompt because one field failed. Diagnose the failure, modify the smallest responsible field set, and recompile.

## Dual Output Contract v1.0

When a visual-narrative Skill is selected, its execution returns one shared `narrative_core`, one `image_prompt` keyframe, and one `video_storyboard`. Both outputs must carry the same `narrative_core_id`. The Core discovers, routes, executes and validates; visual-domain intelligence remains in the registered Skill plugin.
