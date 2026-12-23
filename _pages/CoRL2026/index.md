---
layout: corl2026
permalink: "/CoRL2026/"
corl_sections: [{"anchor": "1-choosing-the-initial-noise", "label": "Choosing the initial noise"}, {"anchor": "2-spatial-and-semantic-guidance", "label": "Spatial and semantic guidance"}, {"anchor": "3-optimization-resampling-and-execution", "label": "Optimization, resampling and execution"}, {"anchor": "4-world-models-for-planning-and-evaluation", "label": "World models for planning and evaluation"}, {"anchor": "5-distilling-spatial-conditioning-into-one-step", "label": "Distilling spatial conditioning into one step"}]
title: "CoRL 2026"
description: "Safe generative motion planning, from diffusion and flow guidance to safe execution. Research takeaways, paper notes and conference posters."
corl_kind: "takeaways"
corl_title: "Safe generative motion planning"
corl_intro: "This review focuses on safety and task guidance in diffusion and flow-based motion planning. The papers examine how initial noise, optimization and soft guidance influence the route a robot takes, and how world models can help anticipate failures before execution."
---

- **[SENTINEL](https://droneslab.github.io/SENTINEL/)** adjusts the sampling schedule so the overall route can take shape before a trajectory-level control barrier function (CBF) corrects unsafe parts of the path late in denoising.
- **Extension to vision–language–action models (VLAs).** A diffusion action head predicts a short sequence of commands, called an action chunk. Applying SENTINEL to a chunk would involve predicting the resulting robot motion and correcting collisions while preserving the intended task.

<h2 id="1-choosing-the-initial-noise">1 · Choosing the initial noise</h2>

**Can a better starting point reduce the need for guidance during sampling?**

- [Golden Ticket](/CoRL2026/papers/r01/) searches for an initial noise vector that works across trials. Reusing it raised [physical block-picking success from 80% to 98%](https://arxiv.org/pdf/2603.15757v4#page=7). The initial search took 150 episodes, but reuse adds little work during execution.
- [Flow Reversal Steering](/CoRL2026/papers/p22/) runs the policy backward from a rough motion to find suitable noise. [PAINT](/CoRL2026/papers/r04/) chooses noise so the next action chunk stays consistent with commands already being executed.
- **SENTINEL connection.** If a path cuts through an obstacle, local corrections can push neighboring waypoints to opposite sides. The segment between them still collides. Choosing initial noise that favors a consistent route around the obstacle could reduce these local traps.
- **Proposed experiment.** Compare random and selected noise on Maze2D and dense PointMass2D maps using trap rate and correction time. On LIBERO, test whether a VLA can learn a prior from successful guided actions and retain their benefits with fewer guidance steps.

<h2 id="2-spatial-and-semantic-guidance">2 · Spatial and semantic guidance</h2>

**How can a robot follow an instruction and avoid obstacles at the same time?**

- [VLS](/CoRL2026/papers/r03/) uses a vision–language model to turn instructions into rewards for each task stage. [OmniGuide](/CoRL2026/papers/r02/) guides the gripper toward a target and away from obstacles. [RoboMAP](/CoRL2026/papers/p06/) identifies regions where the object can be placed.
- **Why both matter.** “Place the cup beside the bowl” allows several placements. If a bottle blocks one side, the robot can choose another valid location while keeping the instruction intact.
- **Trade-off.** The balance between target attraction and obstacle avoidance needs tuning. Repeated guidance also takes time. In [OmniGuide’s hardware setup](https://arxiv.org/pdf/2603.10052v2#page=8), the control frequency fell from 30 Hz to about 15 Hz.
- **Proposed experiment.** VLS used CALVIN and LIBERO-PRO. OmniGuide used RoboCasa. On RoboCasa, compare semantic guidance alone, collision avoidance alone and both together. Measure task completion, collision-free task completion and inference time.

<h2 id="3-optimization-resampling-and-execution">3 · Optimization, resampling and execution</h2>

**Does a safe generated trajectory remain safe during execution?**

- [Optimization-guided diffusion](/CoRL2026/papers/p03/) adjusts the motion during denoising to respect physical constraints. [BayesFP](/CoRL2026/papers/p26/) gives more weight to candidates that satisfy the constraints.
- [CS-Pi](/CoRL2026/papers/p01/) moves an unsafe sample to the nearest feasible action, adds noise and samples again. This gives the policy another chance to produce a natural motion around the corrected action.
- **Planning and execution.** Tracking errors can bring the robot closer to an obstacle than planned. [SafeStreamingFlow](/CoRL2026/papers/p02/) checks the controller’s command at each physical step. In [Hopper](https://arxiv.org/pdf/2610.03132v1#page=8), SafeDiffuser satisfied the planned height constraint but violated it in 85% of rollouts. SafeStreamingFlow recorded no violations in that test.
- **Proposed SENTINEL experiment.** On Maze2D, compare minimum clearance along the corrected path with clearance during execution. Repeat with a controller safety filter to measure how much protection it adds.

<h2 id="4-world-models-for-planning-and-evaluation">4 · World models for planning and evaluation</h2>

**Can predicting the consequences of an action help the planner avoid a failure?**

- **Relevance to safety.** A path can be clear now and become blocked while the robot follows it. A world model can predict how the scene may change and help the planner decide when to revise the next action chunk.
- [WAM-Nav](/CoRL2026/papers/p05/) predicts a short visual future alongside a longer action sequence. With the action horizon fixed at 24 steps, [image-goal navigation success](https://arxiv.org/pdf/2606.04907v2#page=16) was 50.2% with one visual prediction step and 30.4% with 24. This suggests that a long action plan can benefit from predicting just the immediate surroundings.
- [RoFacto](/CoRL2026/papers/p31/) uses the robot’s expected motion to predict how the scene responds. [StressDream](/CoRL2026/papers/r06/) holds the proposed actions fixed and searches for plausible ways they could fail.
- **Proposed experiment.** In WAM-Nav’s ClutterScenes setup, compare obstacle avoidance with and without visual prediction. Measure collision rate and how early the robot changes course.

<h2 id="5-distilling-spatial-conditioning-into-one-step">5 · Distilling spatial conditioning into one step</h2>

**Can a one-step model preserve the spatial information gathered over several denoising steps?**

- [Spatially Conditioned Diffusion Policy](/CoRL2026/papers/p13/) projects the predicted hand path onto a camera image and samples visual features along it. [Joint Localization and Planning](https://arxiv.org/pdf/2409.17995v1) samples map features at the current trajectory waypoints. As the path changes, both models update where they look.
- **SENTINEL connection.** The [map-conditioned planner](/assets/corl2026/figures/SENTINEL-s17.webp) also samples local features at noisy waypoints. As denoising progresses, those waypoints move closer to the final route, making the nearby obstacle geometry more relevant.
- **Preliminary distillation result.** In the project’s trial with the [Factorized Dynamic Koopman (FDK) layer](https://arxiv.org/pdf/2605.24924v1), the one-step student struggled to follow the scene geometry. An early waypoint may lie on the wrong side of a wall. The iterative model can query the map again as the path improves, while the student predicts the clean trajectory directly.
- **Proposed experiment.** Compare the one-step student with each iterative model on its original task. Use Meta-World Hard for manipulation and maps with circular and rectangular obstacles for joint localization and planning. Measure how much inference time is saved and whether task success and collision-free planning are preserved.

<details class="corl-detail" markdown="1">
<summary>Original figures and project results</summary>

**SENTINEL** · [Conditioning architecture](/assets/corl2026/figures/SENTINEL-s17.webp) · [Sampling results](/assets/corl2026/figures/SENTINEL-s18.webp) · [CBF repair](/assets/corl2026/figures/SENTINEL-s19.webp)

**Spatial conditioning** · [SCDP paper](https://arxiv.org/pdf/2606.14535v2) · [Architecture](/assets/corl2026/figures/P13-F2-p3.webp) · [Ablations](/assets/corl2026/figures/P13-F4-p7.webp) · [Map queries](/assets/corl2026/figures/JLP-F2-p3.webp) · [Koopman distillation](/assets/corl2026/figures/DNK-F1-p3.webp)

</details>
