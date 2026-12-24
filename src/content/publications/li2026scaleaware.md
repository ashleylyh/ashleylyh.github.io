---
title: "Scale-Aware 3D Vehicle Reconstruction and Pose Estimation from Monocular Fisheye Image"
authors:
  - Yu-Hsi Ashley Li
  - Vasyl Chomko
  - Kshitij Goyal
  - Jason Deglint
  - David A. Clausi
  - John S. Zelek
  - Yuhao Chen
venue: "12th Annual Conference on Vision and Intelligent Systems (CVIS 2026)"
year: 2026
date: 2026-12-09
type: conference
status: "Accepted: poster and proceedings"
selected: true
---

Overhead fisheye cameras offer wide intersection coverage, yet reconstructing vehicles in metric 3D from a single fisheye image is challenging due to monocular scale ambiguity, fisheye distortion, and limited side-view observations. Recent foundation models recover plausible shapes but struggle with accurate pose, real-world scale, and lack native support for fisheye images. To address these limitations, we propose a scale-aware framework for single fisheye image 3D vehicle reconstruction. Each vehicle is rectified into a perspective view, then reconstructed as 3D mesh guided by road-anchored depth. A constrained refinement grounds the wheels and optimizes vehicle position, heading, and size. Evaluations on DAIR-V2X-I show that our road-anchored guided reconstruction reduces median localization error from 55.35 m to 2.20 m, while the constrained refinement step further reduces it to 0.4 m. On real overhead fisheye footage, refinement raises agreement with detector boxes from a median IoU of 0.14 to 0.72, and further to 0.89, demonstrating robust geometric alignment.
