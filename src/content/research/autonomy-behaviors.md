---
title: Autonomy Behaviors
summary: Expand the behavior capabilities of autonomous systems.
order: 1
projects:
  - title: Prediction-aware motion planning
    tags: [Flow Matching, Motion Prediction, Closed Loop]
    text: >-
      A flow-matching model generates many candidate trajectories, and each is checked against the
      predicted motion of the agents around the car before it drives.
    people: [dongyoung-kim]
    media:
      - src: ../../assets/research/prediction-aware-planning.gif
        alt: Bird's-eye view of a left turn at a junction, stepping through denoising of candidate trajectories, prediction of the other vehicles, scoring, and the selected plan driven in closed loop

  - title: On-vehicle testing with virtual traffic
    tags: [Vehicle Test, Fine-Tuning, Virtual Traffic]
    text: >-
      A planner pretrained on a public driving dataset is fine-tuned on our own driving and tested
      on a real car that drives among simulated vehicles.
    people: [dongyoung-kim]
    media:
      - src: ../../assets/research/on-vehicle-virtual-traffic.gif
        alt: Front camera view above the cabin of the test car, with the planner's bird's-eye view of the simulated vehicles around it
---
