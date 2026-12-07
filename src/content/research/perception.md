---
title: Perception
summary: LiDAR-camera fusion for 3D object detection, tracking and local map generation.
order: 4
topics:
  - LiDAR-camera BEV fusion
  - 3D object detection and tracking
  - HD map construction
figures:
  - src: ../../assets/research/lidar-camera-fusion.png
    alt: BEV fusion encoder feeding a 3D object detector, a Kalman-based tracker and an HD map constructor
    caption: LiDAR-camera fusion pipeline
---

A planner is only as good as the scene it sees. We fuse LiDAR and camera features in bird's-eye view to detect and track objects and to build the local map the planner drives on.
