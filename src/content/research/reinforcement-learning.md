---
title: Reinforcement Learning
summary: Closed-loop reinforcement learning for driving policies, traffic simulation and LiDAR SLAM.
order: 2
projects:
  - title: Closed-loop reinforcement learning for motion planning
    tags: [Closed-Loop RL, GRPO, Action Tokens]
    text: >-
      A token-based driving policy is pretrained by behavior cloning and fine-tuned with GRPO in
      closed-loop simulation, using the closed-loop driving score as the reward.
    people: [sangyoon-kim]
    media:
      - src: ../../assets/research/closed-loop-grpo.gif
        alt: Bird's-eye view of 16 rollouts from the same start state, with collision and off-road counts, for behavior cloning and for the policy after GRPO

  - title: Multi-agent traffic simulation
    tags: [Sim Agents, Multi-Agent RL]
    text: >-
      A decentralized token-based policy controls all agents in the scene and is fine-tuned with
      GRPO using a realism metric as the reward.
    people: [sangyoon-kim]
    media:
      - src: ../../assets/research/multi-agent-simulation.gif
        alt: An intersection seen from above, with the logged future on the left and 32 simulated joint rollouts of vehicles, pedestrians and cyclists on the right

  - title: End-to-end driving
    tags: [End-to-End Driving, Multi-Camera BEV, Neural Rendering, On-Policy Distillation]
    text: >-
      A multi-camera BEV driving policy is trained by on-policy distillation from a privileged-state
      teacher, with closed-loop training and evaluation on neural-rendered scenes.
    people: [sangyoon-kim]
    media:
      - src: ../../assets/research/camera-e2e-driving.gif
        alt: Five camera views around the vehicle above a bird's-eye view showing detected vehicles, the drivable area, the route and the planned path
      - src: ../../assets/research/on-policy-distillation.gif
        alt: The same start state driven by two students; the off-policy student hits the car ahead, the on-policy student keeps its distance

  - title: RL-based LiDAR point selection for SLAM and Gaussian splatting
    tags: [Reinforcement Learning, LiDAR, SLAM, Gaussian Splatting]
    text: >-
      An RL agent determines the number of LiDAR points retained in each scan region, rewarded by
      the SLAM estimation error, and reduces the size of LiDAR Gaussian-splatting maps while
      preserving reconstruction quality.
    people: [jisub-kwak]
    media:
      - src: ../../assets/research/learned-point-selection-slam.gif
        alt: A LiDAR map of a roundabout growing as the vehicle drives, colored by height
      - src: ../../assets/research/learned-point-selection-gaussians.gif
        alt: A Gaussian-splatting map of a test track being built, with the number of Gaussians kept shown at the top
---
