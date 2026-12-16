---
title: Perception
summary: LiDAR-camera fusion for 3D object detection, tracking and local map generation
order: 4
projects:
  - title: Multi-sensor BEV 3D detection and tracking
    tags: [LiDAR-Camera Fusion, BEV Representation, 3D Object Detection, Multi-Object Tracking]
    text: >-
      LiDAR and camera features are fused in a bird's-eye view to detect and track objects in 3D, on
      our own vehicle.
    people: [yunyoung-kook]
    media:
      - src: ../../assets/research/bev-fusion-detection.gif
        alt: Six camera views around the vehicle above the LiDAR point cloud with 3D boxes around the surrounding vehicles, on a campus road

  - title: Visibility-aware online local map construction
    tags: [Online HD Map Construction, Observability Estimation, Temporal Memory, Map Prior Fusion]
    text: >-
      Lane dividers, crosswalks and road boundaries are mapped online from cameras, trusting the
      images where the road is visible and memory and map priors where it is hidden.
    people: [yunyoung-kook]
    media:
      - src: ../../assets/research/local-map-construction.gif
        alt: Six surround camera views next to the predicted local map, with lane dividers in red, crosswalks in blue and road boundaries in green
      - src: ../../assets/research/local-map-construction-campus.gif
        alt: Six camera views on a campus road with the predicted lane dividers and road boundaries drawn on the images, next to the local map
---
