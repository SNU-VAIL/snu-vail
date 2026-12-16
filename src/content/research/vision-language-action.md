---
title: Vision-Language-Action Model
summary: Vision-language-action models that reason about a scene in words before they act.
order: 3
projects:
  - title: How much should a model trust its own reasoning?
    tags: [Vision-Language-Action, Reasoning, Driving, Manipulation]
    text: >-
      A VLA model reasons about the scene in words before it acts; a small controller decides how
      much each action should rely on that reasoning, in driving and robot manipulation.
    people: [dabin-seo]
    media:
      - src: ../../assets/research/vla-reasoning-closed-loop.gif
        alt: Side-by-side tunnel drive in closed-loop simulation with the model's reasoning under each camera view; the original policy collides, ours passes
      - src: ../../assets/research/vla-reasoning-manipulation.gif
        alt: A simulated robot arm asked to close a drawer after taking out an orange, with the original policy on the left and ours on the right
---
