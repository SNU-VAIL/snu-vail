---
title: Autonomy Behaviors
summary: Expand the behavior capabilities of autonomous systems.
order: 1
figures:
  - src: ../../assets/research/diffusion-planner.png
    alt: Architecture of the interaction-aware diffusion planner
    caption: Interaction-aware Diffusion Planner
  - src: ../../assets/research/multimodal-safety-filter.png
    alt: A multimodal GMM policy distribution projected onto the constraint-satisfying set
    caption: Multimodal Safety Filter
  - src: ../../assets/research/berkeley-connected-vehicle.png
    alt: Route through virtual traffic lights driven by the Berkeley connected, automated vehicle
  - src: ../../assets/research/value-iteration.png
    alt: Value iteration compared with the proposed value function approximation over iterations
projects:
  - title: Prediction-aware motion planning
    tags: [Flow Matching, Motion Prediction, Closed Loop]
    text: >-
      A flow-matching model turns noise into 66 candidate trajectories, each guided by a different
      short-term intention (acceleration and yaw rate). Each candidate is scored against the predicted
      motion of surrounding agents for collision risk, road compliance, progress and comfort.
    people: [dongyoung-kim]
    media:
      - src: ../../assets/research/prediction-aware-planning.gif
        alt: Bird's-eye view of a left turn at a junction, stepping through denoising of candidate trajectories, prediction of the other vehicles, scoring, and the selected plan driven in closed loop
        caption: Left turn from a narrow two-way street with oncoming traffic.

  - title: On-vehicle testing with virtual traffic
    tags: [Vehicle Test, Fine-Tuning, Virtual Traffic, FMTC]
    text: >-
      The planner, pretrained on nuPlan, is adapted with about 5.5 hours of our own driving at the FMTC
      test track. There the real car drives among simulated vehicles: low collision risk, with the car's
      actual dynamics and control in the loop.
    people: [dongyoung-kim]
    media:
      - src: ../../assets/research/on-vehicle-virtual-traffic.gif
        alt: Front camera view above the cabin of the test car, with the planner's bird's-eye view of the simulated vehicles around it
        caption: "FMTC test drive: front camera, cabin and planner view. Other vehicles are simulated."
papers:
  - group: Applied research
    keys: [joa2024energy, nair2024predictive, joa2023energy, cao2025simple]
  - group: Theoretical Works
    keys: [joa2025approximate, joa2024piecewise, joa2023output]
---
