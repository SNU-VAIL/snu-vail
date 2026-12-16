---
title: Vision-Language-Action Model
summary: Vision-language-action models with language reasoning for driving and manipulation.
order: 3
projects:
  - title: Adaptive use of language reasoning in VLA models
    tags: [Vision-Language-Action, Reasoning, Driving, Manipulation]
    text: >-
      A lightweight controller adjusts, at each action step, how strongly a frozen VLA model
      conditions on its own language reasoning, evaluated on autonomous driving and robot
      manipulation.
    people: [dabin-seo]
    media:
      - src: ../../assets/research/vla-reasoning-closed-loop.gif
        alt: Side-by-side tunnel drive in closed-loop simulation with the model's reasoning under each camera view; the original policy collides, ours passes
      - src: ../../assets/research/vla-reasoning-manipulation.gif
        alt: A simulated robot arm asked to close a drawer after taking out an orange, with the original policy on the left and ours on the right
---
