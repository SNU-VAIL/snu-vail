---
title: Perception
summary: LiDAR-camera fusion for 3D object detection, tracking and local map generation
order: 4
figures:
  - src: ../../assets/research/lidar-camera-fusion.png
    alt: BEV fusion encoder feeding a 3D object detector, a Kalman-based tracker and an HD map constructor
projects:
  - title: Multi-sensor BEV 3D detection and tracking
    tags: [LiDAR-Camera Fusion, BEV Representation, 3D Object Detection, Multi-Object Tracking]
    text: >-
      A LiDAR and six cameras are fused in a shared bird's-eye-view (BEV) space that keeps both geometric
      and semantic information. Objects are detected in 3D and tracked across frames, on our own vehicle
      and real drives.
    people: [yunyoung-kook]
    media:
      - src: ../../assets/research/bev-fusion-detection.gif
        alt: Six camera views around the vehicle above the LiDAR point cloud with 3D boxes around the surrounding vehicles, on a campus road
        caption: Six cameras (top) and the LiDAR point cloud with 3D boxes (bottom).

  - title: Visibility-aware online local map construction
    tags: [Online HD Map Construction, Observability Estimation, Temporal Memory, Map Prior Fusion]
    text: >-
      Lane dividers, crosswalks and road boundaries are mapped online from surround cameras. The model
      checks which parts of the road are actually visible, follows the cameras there, and relies on
      temporal information and map priors where the road is hidden.
    people: [yunyoung-kook]
    media:
      - src: ../../assets/research/local-map-construction.gif
        alt: Six surround camera views next to the predicted local map, with lane dividers in red, crosswalks in blue and road boundaries in green
      - src: ../../assets/research/local-map-construction-campus.gif
        alt: Six camera views on a campus road with the predicted lane dividers and road boundaries drawn on the images, next to the local map
        caption: "Surround cameras and the predicted local map: lane dividers (red), crosswalks (blue), road boundaries (green)."
---
