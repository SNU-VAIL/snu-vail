---
title: Autonomy Behaviors
summary: Expand the behavior capabilities of autonomous systems.
order: 1
topics:
  - Interaction-aware diffusion planner
  - Multimodal safety filter
  - Closed-loop behavior and motion planning with real-vehicle validation
figures:
  - src: ../../assets/research/diffusion-planner.png
    alt: Architecture of the interaction-aware diffusion planner, from multi-agent scene encoding to scored trajectory samples
    caption: Interaction-aware diffusion planner
  - src: ../../assets/research/multimodal-safety-filter.png
    alt: A multimodal GMM policy distribution projected onto the constraint-satisfying set by a KL-divergence optimization
    caption: Multimodal safety filter
  - src: ../../assets/research/berkeley-connected-vehicle.png
    alt: Route through a series of virtual traffic lights driven by the Berkeley connected, automated vehicle
    caption: Energy-efficient driving with connected, automated vehicles
  - src: ../../assets/research/value-iteration.png
    alt: Plot comparing value iteration against the proposed value function approximation over iterations
    caption: Approximate solutions to stochastic infinite-horizon optimal control
---

How should an autonomous vehicle behave around people who don't behave predictably? We build planners that reason about interaction and multimodal futures, and safety layers that keep learned policies inside hard constraints, then validate them in closed loop and on real vehicles.
