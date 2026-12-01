# IGGLoop: Instance-Grounded Gaussian Looped Transformer for Feed-Forward 4D Driving Scene Reconstruction

**Project Preview · arXiv 2026**

[arXiv](https://arxiv.org/abs/2611.41178) · [PDF](https://arxiv.org/pdf/2611.41178) · [Project page](https://crist-123.github.io/IGGLoop/) · [Video demos](https://crist-123.github.io/IGGLoop/#demos)

## 📋 Overview

**IGGLoop** is an instance-grounded framework for **pose-free, feed-forward 4D driving scene reconstruction**. Given unposed driving videos, it unifies instance segmentation, tracking, Gaussian reconstruction, and motion estimation within a compact framework.

Persistent instance identities connect complementary observations across frames, enabling joint reconstruction and motion estimation for individual traffic participants. The resulting Gaussian assets support controllable scene editing and re-simulation.

![IGGLoop teaser: unified 4D driving scene reconstruction, efficiency comparison, and controllable instance editing](assets/teaser.png)
*IGGLoop reconstructs dynamic driving scenes from unposed videos and supports instance-level editing through motion-aligned Gaussian aggregation and generative asset completion.*

## 🎯 Motivation

Controllable driving simulation requires more than scene-level visual fidelity: individual vehicles and pedestrians must be reconstructed, tracked, and manipulated independently. Existing feed-forward approaches often rely on auxiliary models or 3D annotations for instance-level modeling and control.

Our key observation is that **persistent instance associations allow complementary visual cues to be aggregated across frames for joint Gaussian reconstruction and motion estimation**.

## 🛠 Method

![Overall architecture of IGGLoop](assets/method.png)
*Overall architecture. Semantic and geometric features guide instance, Gaussian, and motion queries, producing dynamic Gaussian scenes and editable instance assets.*

- **Compact Looped Transformer:** A DINOv2 encoder extracts semantic features, while a shared-weight Looped Transformer iteratively refines multi-frame geometric features for camera pose and depth estimation.
- **Instance Segmentation and Tracking:** Instance queries predict object masks and propagate identities across frames, establishing persistent associations between observations of the same object.
- **Instance-Grounded Gaussian Reconstruction:** Gaussian queries aggregate complementary geometry and appearance cues across frames to condition dense Gaussian predictions.
- **Instance Motion Estimation:** Motion queries capture instance-specific temporal dynamics and predict target-time displacements for dynamic scene rendering.
- **Asset Completion and Scene Editing:** Motion-aligned observations are aggregated and completed with a generative prior while preserving scene poses, supporting independent instance insertion, removal, translation, and rotation.

## 📊 Results

### Reconstruction and efficiency on Waymo

| Method | PSNR ↑ | SSIM ↑ | LPIPS ↓ | Inference time ↓ | Parameters ↓ |
| :--- | ---: | ---: | ---: | ---: | ---: |
| DGGT | 27.24 dB | 0.796 | 0.14 | 1.38 s | 2,752.94 M |
| **IGGLoop** | **27.94 dB** | **0.826** | **0.12** | **0.40 s** | **176.52 M** |

Under the evaluation setup reported in our manuscript, IGGLoop improves PSNR by **0.70 dB** over DGGT, uses only **6.4% of its parameters**, and achieves a **3.45× speedup**.

### Zero-shot cross-dataset generalization

The Waymo-trained model generalizes to other driving datasets **without fine-tuning**:

| Dataset | PSNR ↑ | SSIM ↑ | LPIPS ↓ |
| :--- | ---: | ---: | ---: |
| nuScenes | 27.27 dB | 0.807 | 0.14 |
| Argoverse 2 | 26.25 dB | 0.848 | 0.11 |

## 📄 Paper

[**IGGLoop: Instance-Grounded Gaussian Looped Transformer for Feed-Forward 4D Driving Scene Reconstruction**](https://arxiv.org/abs/2611.41178)

Guanfeng Tang, Renkai Luo, Cheng Dai, Siming Li, and Hao Zhao. arXiv:2611.41178, 2026. [Read the PDF](https://arxiv.org/pdf/2611.41178).

## Keywords

4D Scene Reconstruction · 3D Gaussian Splatting · Looped Transformer · Instance Segmentation and Tracking · Motion Estimation · Autonomous Driving · Controllable Scene Editing

## Website

The project page is a buildless static site: `index.html`, `styles.css`, and `script.js`. Figures are rendered directly from the manuscript PDFs; each figure links to its full-resolution PDF. The smaller query-detail figure is intentionally omitted.

The demo is split at its scene cuts into three full-width videos, retaining the original 1920 × 1080 frame:

| Clip | Source interval | Content |
| --- | --- | --- |
| `scene-1.mp4` | 0.0–19.9 s | Vehicles and pedestrians |
| `scene-2.mp4` | 19.9–39.8 s | Multi-vehicle road scene |
| `scene-3.mp4` | 39.8–59.7 s | Intersection with turning traffic |

Clips are silent H.264 MP4s with playback controls and looping. Only the selected clip plays; video files load on demand. The original video and manuscript sources are unchanged.

To preview locally, run `python3 -m http.server 8766 --bind 127.0.0.1` from this directory. To host on GitHub Pages, use the repository's `main` branch and `/` (root) as the publishing source. A `.nojekyll` file bypasses Jekyll processing.
