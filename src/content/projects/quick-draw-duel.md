---
title: Quick Draw Duel!
description: An AI-powered web game that challenges players to outdraw an AI opponent by sketching objects as quickly and accurately as possible, designed for the 2025 Academia Sinica Open House (8 Nov 2025).
heroImage: /images/projects/quickdraw.jpg
category: AI & ML
dates: "Nov 2025"
order: 4
featured: false
code: https://github.com/ashleylyh/quick_draw
tags:
  - "Interactive AI"
  - "Full-Stack Development"
  - "TensorFlow"
  - "FastAPI"
  - "Redis"
  - "WebSocket"
---

An AI-powered web game that challenges players to outdraw an AI opponent by sketching objects as quickly and accurately as possible, designed for the 2025 Academia Sinica Open House.

Built with WebSocket, real-time inference from a pretrained CNN, and a FastAPI and Redis backend. Players get a QR-code certificate, see where their drawings sit among the training data in a UMAP plot, and appear on a live Streamlit leaderboard. Over 380 visitors played during the 3-hour Open House.

## Key Technology & Contributions

- Engineered a responsive multiplayer drawing game frontend with WebSocket integration, enabling real-time sketch input, CNN-based inference, live predicted probability updates, and instant certificate generation across multiple players.
- Developed a scalable Python FastAPI backend with Redis, supporting high-throughput real-time data transmission and storage/retrieval. Implemented QR code generation for on-demand certificate downloads and integrated UMAP dimensionality reduction to visualize player drawing clusters against training datasets.
- Created an interactive Streamlit dashboard with live statistical data visualization, dynamic player rankings, and real-time performance analytics, enhancing audience engagement during the event.
