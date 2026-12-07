---
title: Vision-Language-Action Models
summary: Vision-language-action models for decision making.
order: 3
topics:
  - Meta-action reasoning from camera and language
  - End-to-end driving from front-camera sequences
figures:
  - src: ../../assets/research/vla-architecture.png
    alt: VLA architecture where front-camera images and an instruction pass through vision and text encoders into a large language model that outputs a speed plan, path plan and meta-action
    caption: VLA model producing speed plans, path plans and meta-actions
---

Large vision-language models carry common sense about roads, signs and people. We connect them to the vehicle's action space, so that a driving policy can follow instructions and explain its decisions with meta-actions.
