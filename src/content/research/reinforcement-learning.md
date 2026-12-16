---
title: Reinforcement Learning
summary: Reinforcement learning in closed loop, for driving policies, traffic agents and what to sense.
order: 2
projects:
  - title: Closed-loop reinforcement learning
    tags: [Closed-Loop RL, GRPO, nuPlan, Action Tokens]
    text: >-
      A token-based driving policy is trained by behavior cloning, then fine-tuned with GRPO in a
      closed-loop nuPlan simulator. The reward is the closed-loop driving score, and advantages are
      computed over a group of rollouts from the same start state.
    result: "nuPlan test14, mean CLS over 4 cells: 72.6 (behavior cloning) → 81.2 (GRPO, 6 rounds)."
    people: [sangyoon-kim]
    media:
      - src: ../../assets/research/closed-loop-grpo.gif
        alt: Bird's-eye view of 16 rollouts from the same start state, with collision and off-road counts, for behavior cloning and for the policy after GRPO
        caption: "One start state, 16 sampled rollouts: behavior cloning (left) and after closed-loop GRPO (right)."

  - title: Multi-agent traffic simulation
    tags: [Sim Agents, Multi-Agent RL, WOSAC 2025, Waymo Open Motion]
    text: >-
      One decentralized token policy drives every vehicle, pedestrian and cyclist in the scene. It is
      trained by behavior cloning, then by GRPO with the official realism metric as reward.
    result: "WOSAC 2025 test leaderboard: 3rd, realism meta-metric 0.7878, with a 4.78M-parameter policy."
    people: [sangyoon-kim]
    media:
      - src: ../../assets/research/multi-agent-simulation.gif
        alt: An intersection seen from above, with the logged future on the left and 32 simulated joint rollouts of vehicles, pedestrians and cyclists on the right
        caption: "Logged future (left) and 32 simulated joint rollouts (right); every agent is driven by the policy."

  - title: End-to-end driving from cameras
    tags: [End-to-End Driving, Multi-Camera BEV, Neural Rendering, On-Policy Distillation]
    text: >-
      A student policy drives from five cameras through a BEV encoder and outputs a 4 s plan as action
      tokens. It is distilled from a privileged teacher trained with closed-loop GRPO: the student
      drives, and the teacher labels every state it visits.
    result: "[Innovation Prize](https://huggingface.co/spaces/nvidia/AlpasimE2EClosedLoopChallenge2026), AlpaSim End-to-End Closed-Loop Challenge 2026 (nuPlan track)."
    people: [sangyoon-kim]
    media:
      - src: ../../assets/research/camera-e2e-driving.gif
        alt: Five camera views around the vehicle above a bird's-eye view showing detected vehicles, the drivable area, the route and the planned path
        caption: "Camera input, the student's BEV outputs (magenta) and plan (cyan) at each policy call (2 Hz)."
      - src: ../../assets/research/on-policy-distillation.gif
        alt: The same start state driven by two students; the off-policy student hits the car ahead, the on-policy student keeps its distance
        caption: "Same start state: the off-policy student collides; the on-policy student keeps its distance."

  - title: Learning what to measure
    tags: [Reinforcement Learning, LiDAR, SLAM, Gaussian Splatting]
    text: >-
      An RL agent decides how many LiDAR points to keep in each region of the scan. It learns inside
      the loop of an unmodified SLAM system, rewarded by the estimator's own error, and in front of
      LiDAR Gaussian splatting it keeps the map compact from the start.
    people: [jisub-kwak]
    media:
      - src: ../../assets/research/learned-point-selection-slam.gif
        alt: A LiDAR map of a roundabout growing as the vehicle drives, colored by height
        caption: "Map built with the learned selection on a held-out sequence (MAD-ICP, HeLiPR)."
      - src: ../../assets/research/learned-point-selection-gaussians.gif
        alt: A Gaussian-splatting map of a test track being built, with the number of Gaussians kept shown at the top
        caption: "Gaussian-splatting map built with the learned selection: our vehicle on the FMTC track."
---
