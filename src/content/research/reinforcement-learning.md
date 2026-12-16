---
title: Reinforcement Learning
summary: Reinforcement learning in closed loop, for driving policies, traffic agents and what to sense.
order: 2
projects:
  - title: Closed-loop reinforcement learning
    tags: [Closed-Loop RL, GRPO, Action Tokens]
    text: >-
      A driving policy learned by imitation is improved further with reinforcement learning in
      closed-loop simulation, rewarded by how well it drives.
    people: [sangyoon-kim]
    media:
      - src: ../../assets/research/closed-loop-grpo.gif
        alt: Bird's-eye view of 16 rollouts from the same start state, with collision and off-road counts, for behavior cloning and for the policy after GRPO

  - title: Multi-agent traffic simulation
    tags: [Sim Agents, Multi-Agent RL]
    text: >-
      One policy drives every vehicle, pedestrian and cyclist in a scene, trained with reinforcement
      learning so that the simulated traffic behaves realistically.
    people: [sangyoon-kim]
    media:
      - src: ../../assets/research/multi-agent-simulation.gif
        alt: An intersection seen from above, with the logged future on the left and 32 simulated joint rollouts of vehicles, pedestrians and cyclists on the right

  - title: End-to-end driving from cameras
    tags: [End-to-End Driving, Multi-Camera BEV, Neural Rendering, On-Policy Distillation]
    text: >-
      A policy drives from cameras alone, learning from a privileged teacher that labels every state
      the student visits in closed loop.
    people: [sangyoon-kim]
    media:
      - src: ../../assets/research/camera-e2e-driving.gif
        alt: Five camera views around the vehicle above a bird's-eye view showing detected vehicles, the drivable area, the route and the planned path
      - src: ../../assets/research/on-policy-distillation.gif
        alt: The same start state driven by two students; the off-policy student hits the car ahead, the on-policy student keeps its distance

  - title: Learning what to measure
    tags: [Reinforcement Learning, LiDAR, SLAM, Gaussian Splatting]
    text: >-
      An RL agent learns which LiDAR points are worth keeping, so that SLAM stays accurate and
      Gaussian-splatting maps stay compact.
    people: [jisub-kwak]
    media:
      - src: ../../assets/research/learned-point-selection-slam.gif
        alt: A LiDAR map of a roundabout growing as the vehicle drives, colored by height
      - src: ../../assets/research/learned-point-selection-gaussians.gif
        alt: A Gaussian-splatting map of a test track being built, with the number of Gaussians kept shown at the top
---
