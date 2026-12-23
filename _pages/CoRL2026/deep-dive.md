---
layout: corl2026
permalink: "/CoRL2026/deep-dive/"
corl_sections: [{"anchor": "chosen-papers", "label": "Chosen Papers"}, {"anchor": "what-is-changing", "label": "What is changing"}, {"anchor": "research-agenda", "label": "Research agenda"}, {"anchor": "key-takeaways-and-research-connections", "label": "Key takeaways and research connections"}, {"anchor": "browse-by-research-question", "label": "Browse by research question"}, {"anchor": "individual-paper-notes", "label": "Individual paper notes"}, {"anchor": "diffusion-and-flow-steering", "label": "Diffusion and flow steering"}, {"anchor": "safety-in-generative-motion-planning", "label": "Safety in generative motion planning"}, {"anchor": "vlms-and-vlas", "label": "VLMs and VLAs"}, {"anchor": "world-models", "label": "World models"}, {"anchor": "sources-and-scope", "label": "Sources and scope"}]
title: "CoRL 2026 research deep dive"
corl_title: "Steering generative robot policies"
corl_kind: "deep-dive"
description: "An analysis of 48 papers on robot learning, task guidance, world models and motion planning."
---

A robot reaching for a cup can follow a collision-free wrist trajectory and still strike a nearby bottle with its elbow. This example illustrates a central challenge in generative motion planning. A constraint on a proposed path may leave part of the robot’s executed motion unprotected.

The following 11 papers examine how initial noise, language and spatial guidance, predictive models and feedback control influence robot behavior. The comparison focuses on where each method intervenes, what information it uses and which failures it can prevent.

<aside class="corl-aside" markdown="1">
<strong>Research question</strong>

Under what conditions does steering a generative policy reduce violations during execution? How much improvement is possible with the base policy frozen?

</aside>

<h2 id="chosen-papers">Chosen Papers</h2>

<h3 id="1-how-does-initial-noise-influence-action-selection">1 · How does initial noise influence action selection?</h3>

[Golden Ticket](/CoRL2026/papers/r01/) · [Flow Reversal Steering](/CoRL2026/papers/p22/) · [PAINT](/CoRL2026/papers/r04/)

**Golden Ticket** reuses a single initial noise vector while the policy continues to respond to new observations. In a physical block-picking experiment, the authors report an increase in success from 80% to 98% over 50 held-out episodes. Selecting the vector required 150 search episodes.

**Flow Reversal Steering** derives an initial noise vector from a proposed motion. **PAINT** incorporates actions that the robot has already committed to executing. A key question is whether a fixed vector retains its advantage when the environment changes. For example, a vector that consistently selects a leftward approach may become ineffective if an obstacle blocks that route.

<details class="corl-detail" markdown="1">
<summary>Golden Ticket · Noise initialization and observation feedback</summary>

<a class="corl-figure" href="/assets/corl2026/figures/R01-F2-p2.webp" aria-label="Enlarge Golden Ticket · Reusing a noise vector"><img src="/assets/corl2026/figures/R01-F2-p2.webp" alt="Golden Ticket · Reusing a noise vector" loading="lazy" decoding="async" width="860"></a>
[Figure 2, p. 2](https://arxiv.org/pdf/2603.15757v4#page=2) · [Enlarge](/assets/corl2026/figures/R01-F2-p2.webp)

Both policies receive updated observations. Only the baseline draws a new noise vector at every decision.

</details>

<h3 id="2-how-do-language-instructions-guide-motion">2 · How do language instructions guide motion?</h3>

[VLS](/CoRL2026/papers/r03/) · [OmniGuide](/CoRL2026/papers/r02/) · [RoboMAP](/CoRL2026/papers/p06/)

The instruction “put the cup beside the bowl” admits several valid placements. **VLS** translates language into stage-specific rewards. **OmniGuide** uses attractive and repulsive fields in 3D space. **RoboMAP** represents acceptable placements as spatial regions.

Reducing a region to a single target can discard feasible alternatives. For example, the centroid of two valid regions on opposite sides of a bowl may lie inside it. A comparison of point and region representations could establish whether retaining both regions improves placement success when one becomes obstructed.

<details class="corl-detail" markdown="1">
<summary>OmniGuide · How a geometric objective changes a sample</summary>

<a class="corl-figure" href="/assets/corl2026/figures/R02-F2-p4.webp" aria-label="Enlarge OmniGuide · Turning a spatial cost into an action update"><img src="/assets/corl2026/figures/R02-F2-p4.webp" alt="OmniGuide · Turning a spatial cost into an action update" loading="lazy" decoding="async" width="860"></a>
[Figure 2, p. 4](https://arxiv.org/pdf/2603.10052v2#page=4) · [Enlarge](/assets/corl2026/figures/R02-F2-p4.webp)

Differentiable kinematics maps the estimated action into 3D space. The gradient of a spatial cost then guides the next sampling step.

</details>

<h3 id="3-at-which-stage-should-safety-constraints-apply">3 · At which stage should safety constraints apply?</h3>

[BayesFP](/CoRL2026/papers/p26/) · [CS-Pi](/CoRL2026/papers/p01/) · [SafeStreamingFlow](/CoRL2026/papers/p02/)

**BayesFP** reweights candidate trajectories. **CS-Pi** projects an infeasible sample onto a constraint set and resamples from the corrected proposal. **SafeStreamingFlow** checks the tracking controller’s command immediately before execution.

In the simulated Hopper experiment, several methods satisfied the constraint on the planned trajectory but incurred violations during execution. SafeStreamingFlow recorded zero execution violations in that evaluation. An open question is how often the controller can maintain feasibility as the scene changes.

<details class="corl-detail" markdown="1">
<summary>SafeStreamingFlow · Control input filtering before execution</summary>

<a class="corl-figure" href="/assets/corl2026/figures/P02-F2-p5.webp" aria-label="Enlarge SafeStreamingFlow · One feedback cycle"><img src="/assets/corl2026/figures/P02-F2-p5.webp" alt="SafeStreamingFlow · One feedback cycle" loading="lazy" decoding="async" width="860"></a>
[Figure 2, p. 5](https://arxiv.org/pdf/2610.03132v1#page=5) · [Enlarge](/assets/corl2026/figures/P02-F2-p5.webp) · [Hopper results in Table 4](https://arxiv.org/pdf/2610.03132v1#page=8)

The tracking controller proposes a command. The safety filter can still modify it before the system advances one physical step.

</details>

<h3 id="4-how-much-visual-foresight-does-navigation-require">4 · How much visual foresight does navigation require?</h3>

[WAM-Nav](/CoRL2026/papers/p05/) · [StressDream](/CoRL2026/papers/r06/)

**WAM-Nav** separates the action horizon from the visual prediction horizon. A shared model generates a long action sequence and a shorter visual forecast. **StressDream** steers a video world model toward plausible failures, providing a way to investigate events a short forecast might miss.

A proposed navigation experiment places a blockage just beyond a turn in a corridor. Varying the visual horizon at a fixed replanning rate would test how early the robot can detect the blockage relative to its last opportunity to take another route.

<details class="corl-detail" markdown="1">
<summary>WAM-Nav · Two prediction horizons in one model</summary>

<a class="corl-figure" href="/assets/corl2026/figures/P05-F2-p4.webp" aria-label="Enlarge WAM-Nav · Joint prediction of actions and images"><img src="/assets/corl2026/figures/P05-F2-p4.webp" alt="WAM-Nav · Joint prediction of actions and images" loading="lazy" decoding="async" width="860"></a>
[Figure 2, p. 4](https://arxiv.org/pdf/2606.04907v2#page=4) · [Enlarge](/assets/corl2026/figures/P05-F2-p4.webp)

The shared transformer predicts actions and future images over different horizons. This architecture allows the experiment to isolate the effect of visual forecast length.

</details>

<h2 id="what-is-changing">What is changing</h2>

**The timing of an intervention determines its cost.** Golden Ticket requires an initial search over episodes. VLS constructs and evaluates reward programs during a task. CS-Pi may require repeated sampling to repair a difficult proposal. A fair comparison accounts separately for initial search effort and per-decision latency.

**Goal representation affects downstream control.** SPARC checks object labels in demonstrations, RoboMAP preserves several possible target locations, and OmniGuide converts spatial cues into gradients. Comparing predicted targets with labeled targets under the same controller helps isolate the contribution of perception errors.

**World models differ in what they predict.** LaWAM predicts compact features, WAM-Nav shortens the visual forecast, and RoFacto renders known robot geometry. For control, a prediction is most useful when it distinguishes candidate actions early enough to change the decision.

**Safety and task completion require joint evaluation.** A policy that stops on every trial can avoid collisions while completing no tasks. Relevant measures include completion without a violation, reaction time, fallback frequency and unnecessary stops in known-safe scenes.

<h3 id="comparison-of-four-intervention-mechanisms">Comparison of four intervention mechanisms</h3>

A frozen action generator can be expressed as <span markdown="0">\(A=G_\theta(o,\ell,z)\)</span>, where <span markdown="0">\(o\)</span> denotes the observation, <span markdown="0">\(\ell\)</span> the instruction, <span markdown="0">\(z\)</span> the initial noise and <span markdown="0">\(A\)</span> the proposed action sequence. The sampling variable <span markdown="0">\(\tau\)</span> and physical time <span markdown="0">\(t\)</span> describe distinct processes. A robot may continue executing a previous command while the sampler revises its next proposal.

| Paper | Intervention | Required inputs | Potential failure |
| --- | --- | --- | --- |
| [Golden Ticket](#r01) | Initial noise <span markdown="0">\(z\)</span> reused across calls | Rollouts and task scores | A seed exploits familiar resets |
| [VLS](#r03) | Stage reward <span markdown="0">\(R_s(A)\)</span> and sampling updates | Keypoints, an instruction and a VLM | The reward refers to the wrong object or stage |
| [OmniGuide](#r02) | Energy <span markdown="0">\(E(X(A))\)</span> on predicted 3D motion | A kinematic map <span markdown="0">\(X\)</span> and spatial cues | Missing geometry or opposing gradients |
| [SafeStreamingFlow](#p02) | Control input at physical step <span markdown="0">\(t\)</span> | A trained streaming planner, state, dynamics and barriers | No admissible input at the next step |

**Preserving distinct routes.** Two feasible paths cross a plane at <span markdown="0">\(x=-1\)</span> and <span markdown="0">\(x=+1\)</span>. A bottle occupies <span markdown="0">\(\lvert x\rvert&lt;0.2\)</span>. The mean crossing point, <span markdown="0">\(x=0\)</span>, lies inside the bottle. This example motivates measuring how often both routes survive sampling and which route the robot ultimately executes.

**Scope of the comparison.** VLS and OmniGuide revise a proposal as <span markdown="0">\(\tau\)</span> advances. SafeStreamingFlow models state evolution in physical time. Its analysis depends on specific dynamics and controller assumptions. Applying a similar filter to a frozen generator requires separate validation.

<h3 id="broader-research-context">Broader research context</h3>

- [Avala’s CoRL selection](https://about.avala.ai/news/corl-2026-papers-physical-ai-data) highlights the quality of supervision. For SPARC and DepthWorld, the relevant question is which improvements in annotation or calibration change downstream actions at a fixed data budget.
- [Michelle Sun’s Core Matter recap](https://read.corematter.com/p/corl-2026-recap) describes a slower planner paired with a faster actor. FreeBar and VLA-Feedback illustrate how this timing difference affects the ability to revise the next command when a new observation arrives.
- [Moritz Reuss’s NVIDIA review](https://research.nvidia.com/labs/srl/projects/vla-iclr-2027/) reports that 562 of 1,162 screened ICLR 2027 robotics submissions use standard LIBERO. This finding concerns a separate submission pool. Dynamic scenes, held-out layouts and explicit latency budgets can complement evaluation on familiar benchmarks.

These trends describe the selected studies. The sample reflects specific research interests and cannot establish the prevalence of each approach across CoRL.

<h2 id="research-agenda">Research agenda</h2>

The following three proposed experiments examine how initialization, guidance and prediction affect execution. Their hypotheses and evaluation protocols are distinct from the published results reviewed above.

<h3 id="1-does-noise-selection-reduce-the-need-for-safety-interventions">1 · Does noise selection reduce the need for safety interventions?</h3>

**Hypothesis.** Selecting an initial noise vector that favors a feasible approach will reduce the frequency and magnitude of downstream corrections. The benefit is expected to diminish when the safe approach changes between episodes. Under those conditions, guidance based on current scene geometry may provide a larger benefit.

**Experimental design.** A simulated fixed-base arm reaches for a cup using either of two routes around a bottle. A preliminary check establishes whether the base policy can complete the unobstructed task and sample both routes. Development and test scenes are separated by obstacle layout before seed selection. All six conditions share the same checkpoint, controller, action horizon, sensor update rate and initial scenes.

| Run | Intervention | Effect under study |
| --- | --- | --- |
| A | Fresh Gaussian noise at every call | Baseline variability |
| B | One arbitrary fixed vector per run, repeated across a panel of vectors | Effect of removing randomness |
| C | A fixed vector selected for completion on development layouts | Benefit of reward-based search |
| D | A fixed vector selected for completion without a violation, using the same search budget | Effect of the selection criterion |
| E | Fresh noise with a 3D target and obstacle field | Value of current scene geometry |
| F | The vector from D with the field from E | Whether initialization still matters under guidance |

Each condition would run with and without the same execution filter. An independent collision check would cover the entire arm and the held object. The protocol would specify the observed state, admissible commands, constraints and fallback behavior when the filter cannot find a feasible input. The proposed filter draws on [SafeStreamingFlow](#p02) and requires its own safety analysis.

**Pilot study.** Evaluating eight seeds on ten development scenes requires 80 search episodes. The same trials would support selection for conditions C and D. After selection, the test set would include unseen static layouts, mirrored obstacles and a late change after motion begins. Any revisions prompted by the pilot would require fresh test scenes for the final comparison. This sample can reveal failure modes but cannot establish a low collision probability.

**Evaluation metrics**

- **Safe success** measures the fraction of all episodes that finish within the time limit without a violation. Separate counts of completions, violations, stops and timeouts distinguish the causes of failure.
- **Filter burden** captures how often commands change beyond a stated tolerance, the size of corrections in normalized command units, infeasible solves and fallback duration. Rejected candidates and physical contacts count as separate events.
- **Timing** includes initial search effort, median and 95th-percentile observation-to-command delay, and missed deadlines. Separate comparisons would hold elapsed time or the number of policy calls constant. Paired differences across independent layouts would provide uncertainty estimates.
- **Route coverage** measures the proportion of left and right approaches before filtering. A third category covers trials that enter neither route. Minimum clearance would be recorded for both the proposed trajectory and the executed motion.

**Interpretation.** If B matches C and D, temporal consistency alone may explain the gain. If D helps only on familiar layouts, a follow-up test could select among several seeds using current observations. If F improves planned clearance but increases interventions or deadline misses, the benefit fails to transfer to execution. If the sampler produces neither route, [discovery of missing behaviors](#p25) becomes the immediate research problem.

<h3 id="2-how-can-guidance-errors-be-distinguished-from-sampling-errors">2 · How can guidance errors be distinguished from sampling errors?</h3>

A placement failure can arise from a misidentified object, an inaccurate spatial cost, insufficient search or an outdated observation. The proposed experiment isolates the contribution of each source of error.

**Experimental design.** A scene contains two acceptable placement regions, one partly obstructed. The design pairs three target representations (a labeled region, a predicted point and a predicted heatmap) with two sampling strategies (gradient guidance and particle reweighting). Both samplers use the same region cost, distance field, base policy, scene and time budget. A second comparison replaces the explicit cost with a VLS-style reward evaluated on trajectories with known outcomes.

**Measurements.** The evaluation covers grounding accuracy against the labeled region, proposal feasibility, safe completion and latency. Separate trials introduce an incorrect object label, a depth offset or a delayed frame. An additional layout places the centroid of two valid regions inside an obstacle.

**Interpretation.** A large improvement with labeled targets would implicate perception. Differences between samplers given the same correct target would implicate search. If both produce feasible plans that fail during execution, timing and dynamics warrant further analysis. The comparison draws on [RoboMAP](#p06), [VLS](#r03), [OmniGuide](#r02), [BayesFP](#p26) and [CS-Pi](#p01).

<h3 id="3-does-a-safety-score-remain-calibrated-after-a-policy-change">3 · Does a safety score remain calibrated after a policy change?</h3>

A world model calibrated on ordinary proposals may misjudge trajectories selected through steering. The practical value of a warning also depends on whether the controller has time to respond.

**Experimental design.** The base policy, seed selection and guided sampling would generate proposals in matched scenes. Simulating alternative actions from saved states would establish outcomes for both accepted and rejected proposals. The study would compare a common threshold calibrated on base-policy failures with thresholds calibrated separately for each method. Training, calibration and testing would use disjoint episodes. [StressDream](#r06) scenarios would form a separate challenge set.

**Measurements.** The two conditional error rates in [P33](#p33) answer different questions. What fraction of unsafe proposals pass the check? What fraction of accepted proposals are unsafe? The evaluation would report both rates, their underlying counts, safe success, unnecessary fallback and the time from warning to the last feasible intervention. Independent rollouts would establish whether the predicted event occurs.

**WAM-Nav case study.** The corridor experiment would vary the visual horizon while holding the action horizon, speed and replanning rate constant. The response margin equals the time from detection to the last feasible turn minus the observation-to-command delay. The evaluation would test whether a positive margin predicts a successful turn.

**Interpretation.** If recalibration restores performance without excessive fallback, a shift in the score distribution may explain the original error. If safe and unsafe candidates remain indistinguishable, further tests could incorporate motion or touch observations and shorter forecasts. [Action probes](#p30) and [SafeDojo](#r07) offer complementary ways to investigate the learned representation.

<aside class="corl-aside" markdown="1">
<strong>Discussion</strong>

When an executed motion collides with an obstacle, which evidence distinguishes an error in noise selection, spatial guidance, prediction or control? An initial diagnostic is the difference in minimum clearance between the planned and executed trajectories.

</aside>

[Chosen Papers](#chosen-papers) · [Full collection](#individual-paper-notes) · [Sources and scope](#sources-and-scope)

<h2 id="key-takeaways-and-research-connections">Key takeaways and research connections</h2>

[Research takeaways](/CoRL2026/) · Five questions for SENTINEL, from choosing the initial noise to [one-step spatial conditioning](/CoRL2026/#5-distilling-spatial-conditioning-into-one-step).

<aside class="corl-aside" markdown="1">
<strong>The central finding for SENTINEL</strong>

On held-out layouts, **74.60% of individual trajectories** were collision-free and within bounds. **98.75% of five-candidate sets** contained at least one such path. The next question is whether [SENTINEL](https://droneslab.github.io/SENTINEL/) can select and repair a route in time for safe execution.

*SENTINEL presentation, slide 18. The second percentage measures availability within a set. Actual selection success requires a separate evaluation.*

</aside>

**1. Route selection starts before safety correction.** [Golden Ticket](#r01), [Flow Reversal Steering](#p22) and [PAINT](#r04) show how initial noise can influence the motion a policy generates. In SENTINEL, neighboring waypoints can move to opposite sides of an obstacle during correction, leaving a collision between them. Selecting an approach side from the map before applying the trajectory-level control barrier function (CBF) could reduce these failures.

**2. A task can admit several safe solutions.** [VLS](#r03) expresses task intent through rewards, [OmniGuide](#r02) guides motion in 3D, and [RoboMAP](#p06) preserves regions of acceptable targets. In [EARTH](https://droneslab.github.io/EARTH/), a permitted dumping region could leave several bucket approaches available. Each approach would still require a clearance check for the boom, arm and bucket.

**3. A feasible plan can fail during execution.** [BayesFP](#p26) reweights candidates, [CS-Pi](#p01) repairs and resamples proposals, and [SafeStreamingFlow](#p02) filters the command before execution. SENTINEL’s evaluation should distinguish clearance at sampled waypoints, clearance along the connecting segments and clearance during the actual motion.

**4. Prediction is valuable when it leaves time to intervene.** [WAM-Nav](#p05) separates the visual forecast from the action horizon. [StressDream](#r06) searches for plausible failures. For an excavator, the relevant question is whether a forecast arrives early enough to redirect the bucket after accounting for sensing, replanning and hydraulic response delays.

<aside class="corl-aside" markdown="1">
<strong>Priority research question</strong>

Can route information predict whether the CBF will repair a trajectory more reliably than minimum clearance alone?

</aside>

<details class="corl-detail" markdown="1">
<summary>Evidence behind the research question</summary>

The SENTINEL repair study shows that trajectories with similar minimum signed distances can have different outcomes after correction. Failures cluster among paths that penetrate obstacles deeply, but the two groups overlap. This motivates measuring whether successive waypoints follow a consistent route around an obstacle.

In the separate sampling study, 100% of twenty-candidate sets contained at least one collision-free, in-bounds trajectory. The evaluation covered 100 held-out contexts and four seeds. Selecting a feasible path in time remains a separate test.

The distinction matters on hardware. In [BayesFP’s pick-and-place experiment, Table 2](https://arxiv.org/pdf/2606.21014v3#page=8), task success was 100% with and without guidance, while the collision rate fell from 98% to 6%.

*Source for the sampling and repair results · SENTINEL presentation, slides 18–19.*

</details>

<details class="corl-detail" markdown="1">
<summary>Proposed experiment and evaluation criteria</summary>

Compare three strategies on the same candidate sets and held-out maps.

1. Rank candidates by minimum signed distance.
2. Add a measure of whether nearby waypoints pass an obstacle on a consistent side.
3. Check candidates in order and accept the first feasible path after repair and segment-level collision checking.

All three strategies use the same generator, CBF schedule, final collision checks and planning deadline. Mirrored obstacles test whether a preferred seed can adapt when the available route changes.

Report how often the candidate set contains a feasible path, how often the selected path passes verification after repair, and how often execution finishes without contact. Include deadline misses and fallback frequency. Any acceptance threshold should be calibrated on held-out examples produced by the intended selection rule. Layout shifts require a separate evaluation.

For the excavator model that generates states and hydraulic commands jointly, a complementary test would vary actuator delay while holding the proposed motion fixed. The outcome is the time remaining to stop or redirect the bucket before a predicted collision.

*Project context · SENTINEL presentation, slides 16–21. Sreedharan et al., “Diffusion-Based Trajectory Planning for Excavators with Learned Dynamics Models,” Section 1. These comparisons are proposed experiments.*

</details>

[Chosen Papers](#chosen-papers) · [Research agenda](#research-agenda) · [Full collection](#individual-paper-notes)

<h2 id="browse-by-research-question">Browse by research question</h2>

| Genre | Subgenres | First comparison |
| --- | --- | --- |
| [Diffusion and flow steering](#diffusion-and-flow-steering) | Noise selection, sampling, post-training, architecture | Fixed seed versus learned noise correction |
| [Safety and planning](#safety-in-generative-motion-planning) | Constrained samples, execution, reachability, testing | Feasible plan versus safe execution |
| [VLMs and VLAs](#vlms-and-vlas) | Language guidance, feature editing, geometry, transfer | Correct object versus correct motion |
| [World models](#world-models) | Latent state, dynamics, planning, failure search | Prediction quality versus useful warning time |

[Research trends and references](#what-is-changing) · [Research agenda](#research-agenda) · [Scope and evidence](#sources-and-scope)

<h2 id="individual-paper-notes">Individual paper notes</h2>

The 48 papers are grouped by research question. **P01–P41** correspond to the 41 distinct papers in the [poster inventory](/CoRL2026/posters/). **R01–R07** identify related readings. The [11 chosen papers](#chosen-papers) form the focus of the presentation.

Each abstract summarizes the authors’ research question, methods and findings. The analysis distinguishes reported results from interpretations, illustrative calculations and proposed experiments. Numerical results apply to the settings of the individual studies. [Sources and scope](#sources-and-scope) describes the figure sources.

<details class="corl-detail" markdown="1">
<summary>VLMs and VLAs · 14 papers</summary>

**Turning intent into a guidance signal**<br>
[R03 · VLS](/CoRL2026/papers/r03/) · [R02 · OmniGuide](/CoRL2026/papers/r02/) · [P06 · RoboMAP](/CoRL2026/papers/p06/) · [P28 · SPARC](/CoRL2026/papers/p28/)

**Steering a representation**<br>
[P23 · Dr. VLA](/CoRL2026/papers/p23/) · [P24 · FLEX](/CoRL2026/papers/p24/)

**Seeing the last few millimeters**<br>
[P14 · GeoAlign](/CoRL2026/papers/p14/) · [P09 · MotionVLA](/CoRL2026/papers/p09/) · [P13 · Spatially Conditioned Diffusion Policy](/CoRL2026/papers/p13/) · [P38 · Robot-DIFT](/CoRL2026/papers/p38/) · [P37 · MIND-Grasp](/CoRL2026/papers/p37/)

**Transferring intent between bodies**<br>
[P08 · DualSpace-VLA](/CoRL2026/papers/p08/) · [P27 · AirVLA](/CoRL2026/papers/p27/) · [P07 · IntentNav](/CoRL2026/papers/p07/)

</details>

<details class="corl-detail" markdown="1">
<summary>Safety in generative motion planning · 12 papers</summary>

**Keeping a feasible action plausible**<br>
[P01 · CS-Pi](/CoRL2026/papers/p01/) · [P03 · Optimization-guided diffusion](/CoRL2026/papers/p03/) · [P12 · ObstaDiff](/CoRL2026/papers/p12/)

**Protecting what actually gets executed**<br>
[P02 · SafeStreamingFlow](/CoRL2026/papers/p02/) · [P41 · Future-aware flow planning](/CoRL2026/papers/p41/) · [P17 · FreeBar](/CoRL2026/papers/p17/) · [P18 · VLA-Feedback](/CoRL2026/papers/p18/)

**Feasibility across robots and changing dynamics**<br>
[P39 · CMRDF](/CoRL2026/papers/p39/) · [P36 · VIGOR-MPC](/CoRL2026/papers/p36/) · [P40 · FT-WBC](/CoRL2026/papers/p40/)

**How much evidence is enough**<br>
[P04 · Limits of sampled reachability](/CoRL2026/papers/p04/) · [P11 · Paired failure discovery](/CoRL2026/papers/p11/)

</details>

<details class="corl-detail" markdown="1">
<summary>World models · 11 papers</summary>

**Testing what a latent state knows**<br>
[P30 · Prediction over reconstruction](/CoRL2026/papers/p30/) · [P33 · Partially observable safety](/CoRL2026/papers/p33/) · [P29 · DepthWorld](/CoRL2026/papers/p29/) · [P31 · RoFacto](/CoRL2026/papers/p31/)

**Predicting only as far as control needs**<br>
[P19 · LaWAM](/CoRL2026/papers/p19/) · [P05 · WAM-Nav](/CoRL2026/papers/p05/) · [P34 · Hierarchical latent planning](/CoRL2026/papers/p34/)

**Using imagined trajectories for learning**<br>
[P10 · Chunk-wise policy optimization](/CoRL2026/papers/p10/) · [P32 · Coupled world models](/CoRL2026/papers/p32/)

**Searching for failures and learning from them**<br>
[R06 · StressDream](/CoRL2026/papers/r06/) · [R07 · SafeDojo](/CoRL2026/papers/r07/)

</details>

<details class="corl-detail" markdown="1">
<summary>Diffusion and flow steering · 11 papers</summary>

**Choosing a noise vector**<br>
[R01 · Golden Ticket](/CoRL2026/papers/r01/) · [P22 · Flow Reversal Steering](/CoRL2026/papers/p22/) · [R04 · PAINT](/CoRL2026/papers/r04/) · [P16 · AWLS](/CoRL2026/papers/p16/)

**Changing the distribution during sampling**<br>
[P26 · BayesFP](/CoRL2026/papers/p26/) · [R05 · Proxy Policy Steering](/CoRL2026/papers/r05/)

**Learning better behavior from imperfect examples**<br>
[P15 · Progress-guided preferences](/CoRL2026/papers/p15/) · [P35 · FlowDPG](/CoRL2026/papers/p35/) · [P25 · Guided discovery](/CoRL2026/papers/p25/)

**What the architecture permits**<br>
[P21 · Compositional diffusion planning](/CoRL2026/papers/p21/) · [P20 · AgileDP](/CoRL2026/papers/p20/)

</details>

<h2 id="diffusion-and-flow-steering">Diffusion and flow steering</h2>

<details class="corl-detail" markdown="1">
<summary>Papers in this section</summary>

**Choosing a noise vector**<br>
[Golden Ticket](/CoRL2026/papers/r01/) · [Flow Reversal Steering](/CoRL2026/papers/p22/) · [PAINT](/CoRL2026/papers/r04/) · [AWLS](/CoRL2026/papers/p16/)

**Changing the distribution during sampling**<br>
[BayesFP](/CoRL2026/papers/p26/) · [Proxy Policy Steering](/CoRL2026/papers/r05/)

**Learning better behavior from imperfect examples**<br>
[Progress-guided preferences](/CoRL2026/papers/p15/) · [FlowDPG](/CoRL2026/papers/p35/) · [Guided discovery](/CoRL2026/papers/p25/)

**What the architecture permits**<br>
[Compositional diffusion planning](/CoRL2026/papers/p21/) · [AgileDP](/CoRL2026/papers/p20/)

</details>

**Which part of the generator should change?** The four interventions are initial noise selection, guidance during sampling, trajectory reweighting and policy updates. Each incurs costs at a different stage. [OmniGuide](#r02) and [VLS](#r03) illustrate how the source of guidance influences sampling.

<h3 id="choosing-a-noise-vector">Choosing a noise vector</h3>

In the cup example, the arm can reach around either side of the bottle. A particular noise vector may consistently select the left route. That is useful until the bottle moves left. The following four methods differ in what information can change the choice.

<h4 id="r01">R01 · Golden Ticket</h4>

[Full paper note](/CoRL2026/papers/r01/) · [All papers](#individual-paper-notes)

[You've Got a Golden Ticket: Improving Generative Robot Policies With A Single Noise Vector](https://arxiv.org/abs/2603.15757)<br>
Omkar Patil et al. · **Core comparison** · Related preprint · [Code](https://github.com/rai-opensource/lottery_tickets/)

**Abstract**<br>
Can a frozen policy improve simply by reusing one initial noise vector? Patil and colleagues evaluate candidate vectors over repeated episodes, select one by downstream reward and reuse it across decisions. The policy still observes the state, so a constant seed can produce different actions. The October revision (v4) reports gains on 46 of 51 tasks. In one physical block-picking test, success rose from 80% to 98% on 50 held-out episodes after 150 search episodes across six candidates.

**Research implications**<br>
A fixed vector provides a baseline for learned steering methods. The adaptation cost includes the episodes required to select that vector. Once chosen, the vector adds no new network to the control loop.

**Open research question**<br>
Does a ticket encode a transferable approach direction or exploit a particular reset distribution? Ranking the same tickets in mirrored scenes would reveal whether the preferred vector changes when the blocked side switches.

<h4 id="p22">P22 · Flow Reversal Steering</h4>

[Full paper note](/CoRL2026/papers/p22/) · [All papers](#individual-paper-notes)

[Improving Robotic Generalist Policies via Flow Reversal Steering](https://arxiv.org/abs/2606.13675)<br>
Andy Tang et al. · [Poster](/assets/corl2026/posters/CoRL26-P22-IMG_3871.webp)

**Abstract**<br>
How can a rough action suggested by a person or VLM invoke a skill inside a generalist? Flow Reversal Steering runs an approximate action backward through a flow policy to find a noise input, then uses nearby latent inputs to elicit plausible actions. The authors demonstrate zero-shot manipulation, distillation into a small noise predictor and reinforcement learning initialized with semantic guidance.

**Research implications**<br>
Golden Ticket starts from reward and searches for a seed. This method starts from a guess about the action. Its value should be highest when that guess gets the broad motion right but misses the details.

**Open research question**<br>
How much lateral error can the guide tolerate before reversing the flow selects a different route or grasp?

<h4 id="r04">R04 · PAINT</h4>

[Full paper note](/CoRL2026/papers/r04/) · [All papers](#individual-paper-notes)

[Start Right, Arrive Right: Asynchronous Execution via Initial Noise Selection](https://arxiv.org/abs/2606.19774)<br>
Trong-Bao Ho et al. · Additional CoRL reading

**Abstract**<br>
Can a robot generate its next chunk while keeping the actions already committed during inference? PAINT uses backward Euler inversion to choose initial noise and repaints the chunk to respect the overlapping prefix. The original flow runs without gradient guidance. Across 12 simulated benchmarks and six physical tasks, the authors report closer prefix agreement with task performance comparable to real-time chunking.

**Research implications**<br>
Here the noise encodes a timing constraint. The paper’s limitations identify two testable assumptions. Prefix noise should mostly affect prefix actions, and flow paths should be straight enough to invert accurately.

**Open research question**<br>
If a new obstacle appears, how much freedom remains in the suffix after matching the prefix? The diversity of the remaining actions can be measured across increasing delays.

<h4 id="p16">P16 · AWLS</h4>

[Full paper note](/CoRL2026/papers/p16/) · [All papers](#individual-paper-notes)

[AWLS: Advantage-Weighted Latent Steering for One-Step Generative Robotic Manipulation Policies](https://arxiv.org/abs/2610.27736)<br>
Jiahong Tang et al. · [Poster](/assets/corl2026/posters/CoRL26-P16-IMG_3864.webp)

**Abstract**<br>
Can mixed-quality demonstrations improve a frozen one-step generator? Advantage-Weighted Latent Steering learns a small, observation-dependent adjustment to its random input. The training loss gives better demonstrated actions more weight while stopping gradients through the critic. The authors also screen checkpoints for sensitivity to noise, then test on simulated and physical manipulation.

**Research implications**<br>
Before training a steering module, perturb the noise and measure whether the decoder moves at all. A decoder that ignores noise gives the steering module little influence.

**Open research question**<br>
Does high noise sensitivity predict useful changes in approach direction, or merely more variation in the final gripper position?

<h3 id="changing-the-distribution-during-sampling">Changing the distribution during sampling</h3>

The next pair asks where the direction of improvement comes from. BayesFP starts with an explicit cost function. Proxy Policy Steering learns a direction from demonstrations. Both preserve the base weights, but only one dispenses with additional policy training.

<h4 id="p26">P26 · BayesFP</h4>

[Full paper note](/CoRL2026/papers/p26/) · [All papers](#individual-paper-notes)

[BayesFP: Posterior Estimation with Flow-Based Policy Priors via Feynman-Kac Sampling](https://arxiv.org/abs/2606.21014)<br>
Sreevardhan Sirigiri et al. · [Poster](/assets/corl2026/posters/CoRL26-P26-IMG_3875.webp)

**Abstract**<br>
How can a policy respect a deployment-time cost while retaining demonstrated behavior? BayesFP treats the policy as a prior, favors low-cost trajectories and uses Feynman–Kac particle corrections for diffusion and deterministic flows. In the SO101 pick-and-place experiment, both variants completed the task every time, yet adding guidance reduced measured collisions from 98% to 6% (Table 2). Rebuilding the distance field adds latency.

**Research implications**<br>
Task success alone would have erased the main result. Particle weighting can keep several alternatives alive, but a strong penalty cannot rescue a feasible mode that no particle explores.

**Open research question**<br>
At a fixed deadline, how often do four particles cover both sides of an obstacle? Four independent draws followed by a feasibility check provide a baseline.

<h4 id="r05">R05 · Proxy Policy Steering</h4>

[Full paper note](/CoRL2026/papers/r05/) · [All papers](#individual-paper-notes)

[Proxy Policy Steering](https://arxiv.org/abs/2609.09148)<br>
Chuanruo Ning et al. · Additional CoRL reading

**Abstract**<br>
Can a small set of demonstrations specify how a frozen generalist should change? One small policy learns the generalist’s behavior on target observations. A second, initialized from it, learns the task. Their calibrated velocity difference adjusts the base flow during sampling. The authors report improvements across eight physical and four simulated tasks, including cases where the original policy never succeeded.

**Research implications**<br>
The reference proxy removes behavior that the base already supplies. The trade-off is additional training plus two small predictions per sampling step. This is useful when a demonstration is easier to provide than an accurate reward.

**Open research question**<br>
Does the residual preserve the generalist’s recovery skills when an obstacle pushes the robot into a state absent from both proxy datasets?

<h3 id="learning-better-behavior-from-imperfect-examples">Learning better behavior from imperfect examples</h3>

<h4 id="p15">P15 · Progress-guided preferences</h4>

[Full paper note](/CoRL2026/papers/p15/) · [All papers](#individual-paper-notes)

[Progress-Guided Preference Generation for Aligning Generative Control Policies](https://arxiv.org/abs/2610.25692)<br>
Tung Minh Luu et al. · [Poster](/assets/corl2026/posters/CoRL26-P15-IMG_3862.webp)

**Abstract**<br>
Can a robot rank its own attempts without a human labeling every pair? PGPG aligns each rollout with the ordered stages of a few successful demonstrations. It converts progress into preference labels for fine-tuning diffusion and flow policies. The authors report gains over supervised fine-tuning on long-horizon tasks.

**Research implications**<br>
Progress supplies denser feedback than a final success bit. It may also penalize a valid safety detour if the reference demonstrations all take a direct route.

**Open research question**<br>
Can an alignment score distinguish backtracking to avoid contact from losing progress? Two equally successful routes with different intermediate states would test that distinction.

<h4 id="p35">P35 · FlowDPG</h4>

[Full paper note](/CoRL2026/papers/p35/) · [All papers](#individual-paper-notes)

[FlowDPG: Deterministic Policy Gradient on Flow Matching Policies for Real-World Manipulation](https://arxiv.org/abs/2606.22303)<br>
Kexin Shi et al. · [Poster](/assets/corl2026/posters/CoRL26-P35-IMG_3897.webp)

**Abstract**<br>
How can reinforcement learning update a flow policy without differentiating through every integration step? FlowDPG estimates the clean action in one step, evaluates the critic’s gradient there and distills the correction into the learned velocity field. Multi-step sampling stays intact. The authors report 92% assembly success on a dual-arm system and an 86% cooking rubric score on another robot.

**Research implications**<br>
FlowDPG uses the critic to specify a direction for improvement, while AWLS uses it to rank observed examples. The cooking rubric and binary assembly success measure different outcomes.

**Open research question**<br>
When a critic extrapolates poorly near forbidden states, which update produces fewer high-value but infeasible actions?

<h4 id="p25">P25 · Guided discovery</h4>

[Full paper note](/CoRL2026/papers/p25/) · [All papers](#individual-paper-notes)

[Guided Discovery of New Behaviors using Diffusion Policies](https://arxiv.org/abs/2606.08743)<br>
Dian Yu et al. · [Poster](/assets/corl2026/posters/CoRL26-P25-IMG_3874.webp)

**Abstract**<br>
Can guided sampling find useful behavior that is scarce in the demonstrations? The method biases diffusion particles toward underrepresented but promising trajectories, refines candidates with trajectory optimization and adds repaired examples to training. The authors recover alternative manipulation behaviors that ordinary sampling tends to miss.

**Research implications**<br>
This is a way to expand the training set when a frozen policy rarely proposes a needed detour. Route coverage after repair and retraining indicates which behaviors persist.

**Open research question**<br>
Do recovered modes remain accessible under ordinary sampling on new layouts, or do they disappear once the discovery objective is removed?

<h3 id="what-the-architecture-permits">What the architecture permits</h3>

<h4 id="p21">P21 · Compositional diffusion planning</h4>

[Full paper note](/CoRL2026/papers/p21/) · [All papers](#individual-paper-notes)

[What Do You Need for Compositional Generalization in Diffusion Planning?](https://arxiv.org/abs/2505.18083)<br>
Quentin Clark and Florian Shkurti · [Poster](/assets/corl2026/posters/CoRL26-P21-IMG_3870.webp)

**Abstract**<br>
Why can some diffusion planners assemble novel paths from familiar pieces? Clark and Shkurti isolate two useful properties. A pattern should still work if shifted in time, and nearby states should govern local transitions. Their Eq-Net architecture uses both properties and generates diverse long paths after training on short fragments.

**Research implications**<br>
A missing solution may reflect how the backbone combines skills. Even perfect guidance struggles if the required transition never appears among plausible samples.

**Open research question**<br>
Can local stitching respect a constraint that depends on distant history, such as a cumulative exposure limit? Identical local paths with different accumulated costs provide a controlled test.

<h4 id="p20">P20 · AgileDP</h4>

[Full paper note](/CoRL2026/papers/p20/) · [All papers](#individual-paper-notes)

[AgileDP: Quantizing Diffusion Policy via Dynamic Scaling and Reweighted Distillation](https://openreview.net/forum?id=Gr9nFtFTjn)<br>
Jiyeon Joung et al. · [Poster evidence](/assets/corl2026/posters/CoRL26-P20-IMG_3869.webp) · Results transcribed from the photo

**Abstract**<br>
Can a diffusion controller retain fine corrections after quantization? The poster describes rescaling activations at each denoising time and concentrating distillation on action elements with large relative errors. With four-bit weights and activations, AgileDP reports 70% success on Transport and 66% on ToolHang in simulation, where the compared four-bit methods scored zero.

**Research implications**<br>
Small absolute errors can dominate a fine correction. Measuring observation-to-actuation delay would establish whether quantization enables faster feedback.

**Open research question**<br>
Does quantization preserve the ranking of nearby noise vectors and the accuracy of steering gradients close to contact?

[Back to the four genres](#browse-by-research-question) · [Research agenda](#research-agenda)

<h2 id="safety-in-generative-motion-planning">Safety in generative motion planning</h2>

<details class="corl-detail" markdown="1">
<summary>Papers in this section</summary>

**Keeping a feasible action plausible**<br>
[CS-Pi](/CoRL2026/papers/p01/) · [Optimization-guided diffusion](/CoRL2026/papers/p03/) · [ObstaDiff](/CoRL2026/papers/p12/)

**Protecting what actually gets executed**<br>
[SafeStreamingFlow](/CoRL2026/papers/p02/) · [Future-aware flow planning](/CoRL2026/papers/p41/) · [FreeBar](/CoRL2026/papers/p17/) · [VLA-Feedback](/CoRL2026/papers/p18/)

**Feasibility across robots and changing dynamics**<br>
[CMRDF](/CoRL2026/papers/p39/) · [VIGOR-MPC](/CoRL2026/papers/p36/) · [FT-WBC](/CoRL2026/papers/p40/)

**How much evidence is enough**<br>
[Limits of sampled reachability](/CoRL2026/papers/p04/) · [Paired failure discovery](/CoRL2026/papers/p11/)

</details>

**What exactly is constrained, and when?** In the cup retrieval example, a wrist trajectory that appears collision-free in the camera view may leave insufficient elbow clearance. A valid trajectory may also arrive too late for the controller to execute it. Each failure requires a different test.

| Evidence | Question it answers | What remains to check |
| --- | --- | --- |
| Lower energy or cost | Did the optimizer prefer this candidate? | Units, missing geometry and the executed path |
| Feasible sample | Does this plan pass the specified check? | Tracking error and changes after sensing |
| Consistent chunk boundary | Does the new chunk agree with committed actions? | Whether either action is safe |
| Forward invariance under assumptions | Does the modeled trajectory stay in a specified set? | State error, discretization and continued feasibility |
| Calibrated false acceptance | How often is an unsafe case accepted under the stated sampling assumptions? | Risk among accepted cases and distribution shift |

<h3 id="keeping-a-feasible-action-plausible">Keeping a feasible action plausible</h3>

<h4 id="p01">P01 · CS-Pi</h4>

[Full paper note](/CoRL2026/papers/p01/) · [All papers](#individual-paper-notes)

[CS-Pi: Constraint-Satisfying Flow Policy Sampling](https://arxiv.org/abs/2611.08654)<br>
Soumojit Bhattacharya et al. · [Poster](/assets/corl2026/posters/CoRL26-P01-IMG_3819.webp)

**Abstract**<br>
How can a flow policy satisfy a new constraint without destroying its learned behavior? CS-Pi draws an action, projects a violating draw to feasibility, adds noise proportional to the size of the repair and reruns the frozen policy. The [authors’ tables](https://sumo048.github.io/CS-pi_site/) report 81.3% versus 55.3% safe success for projection alone on the shelf. On the Franka, the comparison is 55% versus 40% over two layouts with ten trials each.

**Research implications**<br>
A projection can clear the bottle yet spoil the grasp. Resampling gives the policy another chance to complete a natural motion. The small hardware study also records a cost of 0.143 versus 0.099 seconds per step.

**Open research question**<br>
Under a hard deadline, when should the robot abandon another draw and enter a validated fallback? The relevant comparison is safe completion as a function of the retry limit.

<h4 id="p03">P03 · Optimization-guided diffusion</h4>

[Full paper note](/CoRL2026/papers/p03/) · [All papers](#individual-paper-notes)

[Grounding Generative Policies in Physics: Optimization-Guided Diffusion for Robot Control](https://arxiv.org/abs/2606.24208)<br>
Sabrina Bodmer et al. · [Poster](/assets/corl2026/posters/CoRL26-P03-IMG_3822.webp)

**Abstract**<br>
Can the sampler account for the robot that must execute the plan? The authors replace the random perturbation in a reverse diffusion step with an optimized correction. The optimization can encode reachability, collision constraints and the ability of a particular controller to track the motion. Tests cover dexterous grasps and dynamic manipulation, with task gains even when competing methods achieve similar feasibility.

**Research implications**<br>
Reachability describes whether a pose can be attained. Trackability describes whether the controller can get there on time. A sampler can improve one and leave the other unchanged.

**Open research question**<br>
If a cheap kinematic screen is followed by a controller-aware check, how many expensive checks can be skipped before tracking failures rise?

<h4 id="p12">P12 · ObstaDiff</h4>

[Full paper note](/CoRL2026/papers/p12/) · [All papers](#individual-paper-notes)

[ObstaDiff: Generalizable Diffusion Policy Learning via Obstacle-aware Representations](https://arxiv.org/abs/2609.10918)<br>
Jiawen Wang et al. · [Poster](/assets/corl2026/posters/CoRL26-P12-IMG_3859.webp)

**Abstract**<br>
Could a diffusion policy learn obstacle awareness from a more specific visual representation? ObstaDiff separates target, obstacle and background features and conditions the approach toward a task-specific intermediate pose. On greenhouse hardware it achieved 75.41% task success and 8.20% obstacle collisions over 61 trials for that method, within 366 total executions.

**Research implications**<br>
Encoding clutter explicitly improves the proposal before any online repair. The two percentages are separate measurements. Their overlap is needed to compute safe success.

**Open research question**<br>
Does a learned obstacle representation still help when paired with CS-Pi, or do both methods resolve the same easy collisions?

<h3 id="protecting-what-actually-gets-executed">Protecting what actually gets executed</h3>

<h4 id="p02">P02 · SafeStreamingFlow</h4>

[Full paper note](/CoRL2026/papers/p02/) · [All papers](#individual-paper-notes)

[Safe Streaming Flow Planning by Aligning Sampling Dynamics with Execution Dynamics](https://arxiv.org/abs/2610.03132)<br>
Seunghwan Jang et al. · **Core comparison** · [Poster](/assets/corl2026/posters/CoRL26-P02-IMG_3821.webp)

**Abstract**<br>
Why repeatedly constrain an entire trajectory if only the next step will execute? SafeStreamingFlow learns a goal-conditioned vector field that advances the state in physical time. A hierarchical predictor handles second-order motion, and a discrete-time high-order control barrier function corrects the next input. Across four simulated domains the method reduces latency while maintaining competitive goal reaching. In Hopper, Table 4 reports zero measured execution violations for the method despite frequent violations for several trajectory-level alternatives.

**Research implications**<br>
Theorem 1 assumes the paper’s discretized system, an initial state in the required sets and an admissible input satisfying all barrier inequalities at every step. Section 6 reports infeasibility and violations in Maze2D Large. The paper leaves recursive feasibility open. This is a learned streaming planner, so attaching a filter to a frozen VLA would test a different system.

**Open research question**<br>
Can a longer-range guide keep the robot out of states where the next barrier problem has no solution? Clearance before the first infeasible solve can reveal a loss of maneuvering space even when no collision follows.

<h4 id="p41">P41 · Future-aware flow planning</h4>

[Full paper note](/CoRL2026/papers/p41/) · [All papers](#individual-paper-notes)

[Future-Aware Flow Planning for Safe UAV Target Following](https://arxiv.org/abs/2609.10166)<br>
Boning Feng et al. · [Poster](/assets/corl2026/posters/CoRL26-P41-C2AA9BAA-FE1B-4742-9CA7-CA283F307322.webp)

**Abstract**<br>
How much of the future should guide a planner when it can execute only a short segment? This study conditions flow-generated paths on forecasts over the planning horizon, then checks and repairs the immediately executable portion during sampling. In simulation it improves the safety–tracking trade-off under distribution shift. A model-predictive baseline remains smoother and stronger on some thresholded metrics.

**Research implications**<br>
Future conditioning changes which options are proposed. Prefix repair changes which part is allowed to execute. The authors’ separate comparisons make this a useful design for a manipulation ablation.

**Open research question**<br>
How does the preferred prefix length change as forecasts become less reliable? A fixed perception update rate isolates the effect of the forecast horizon.

<h4 id="p17">P17 · FreeBar</h4>

[Full paper note](/CoRL2026/papers/p17/) · [All papers](#individual-paper-notes)

[Barrier-Constrained Guidance For Real-time Asynchronous VLA Execution](https://arxiv.org/abs/2610.14997)<br>
Wenbo Yu et al. · [Poster](/assets/corl2026/posters/CoRL26-P17-IMG_3866.webp)

**Abstract**<br>
How can asynchronously generated VLA actions join a stream that is already running? FreeBar applies a closed-form, barrier-inspired correction as generation proceeds. The allowable mismatch shrinks near the end of sampling, preserving flexibility earlier on. The authors report gains over naive asynchronous execution and lower per-chunk latency than real-time chunking.

**Research implications**<br>
The protected quantity is overlap consistency in action space. A perfectly smooth handover can continue directly into an obstacle. In [SafeStreamingFlow](#p02), the barrier instead constrains physical state evolution.

**Open research question**<br>
Which part of the prefix is physically irrevocable and which part can still be changed? A consistency measure restricted to the committed interval distinguishes unavoidable commitments from revisable actions.

<h4 id="p18">P18 · VLA-Feedback</h4>

[Full paper note](/CoRL2026/papers/p18/) · [All papers](#individual-paper-notes)

[Catch Me If You Can: Real-Time Feedback Denoising for Responsive VLAs](https://arxiv.org/abs/2609.21022)<br>
Yiheng Ji et al. · [Poster](/assets/corl2026/posters/CoRL26-P18-IMG_3867.webp)

**Abstract**<br>
What if the last denoising step waited for the latest camera frame? VLA-Feedback computes a chunk slowly, then uses a lightweight final correction at each action. It matched GR00T on static LIBERO while dynamic simulation success rose from 27.5% to 85%. Real-robot success improved from 51% to 73% in the reported evaluation.

**Research implications**<br>
A late observation can be worth more than additional computation on a stale one. Perturb a scene after the initial plan to distinguish fast feedback from a stronger static policy.

**Open research question**<br>
Can the final update invalidate a previously checked action? Applying the same check immediately before and after feedback isolates the effect of the update.

<h3 id="feasibility-across-robots-and-changing-dynamics">Feasibility across robots and changing dynamics</h3>

<h4 id="p39">P39 · CMRDF</h4>

[Full paper note](/CoRL2026/papers/p39/) · [All papers](#individual-paper-notes)

[CMRDF: Morphology-Conditioned Reachability Fields for Task-Space Robot Policy Transfer](https://cmrdf-project.github.io/)<br>
Ziyun Yang et al. · [Poster](/assets/corl2026/posters/CoRL26-P39-621DC9BE-08A0-4AE6-BB1C-62C332BC7308.webp) · Author project page

**Abstract**<br>
Can one quickly test whether another arm can reach a transferred pose? CMRDF first learns reachable positions, then learns feasible orientations at selected positions. The differentiable distance estimates support local pose repair. The authors report a 2.5 percentage point gain in full-pose classification over a monolithic model at matched inverse-kinematics budgets.

**Research implications**<br>
A reachability field could supplement OmniGuide’s external obstacle field. Individually reachable waypoints can still require incompatible joint configurations along a path.

**Open research question**<br>
How often do independently repaired waypoints admit one continuous, collision-free joint trajectory? Jumps between inverse-kinematics solutions would expose discontinuities.

<h4 id="p36">P36 · VIGOR-MPC</h4>

[Full paper note](/CoRL2026/papers/p36/) · [All papers](#individual-paper-notes)

[VIGOR-MPC: Vision-Guided Objective Regulation MPC](https://arxiv.org/abs/2610.20333)<br>
Jelena Trisovic et al. · [Poster](/assets/corl2026/posters/CoRL26-P36-IMG_3898.webp)

**Abstract**<br>
Can vision change a controller’s priorities quickly enough to emulate a longer planning horizon? A privileged simulation teacher plans far ahead. A recurrent student uses partial visual observations to tune the costs of a short-horizon model predictive controller (MPC). In racing tests it approaches teacher lap times on new tracks with over 90% less computation per step.

**Research implications**<br>
This is a useful comparison for generative control. It gives learning the job of choosing objectives while keeping the optimizer visible. The teacher’s visibility properties do not automatically transfer to its student.

**Open research question**<br>
If the student and a generative policy see the same occlusions, which recovers faster after a misleading observation?

<h4 id="p40">P40 · FT-WBC</h4>

[Full paper note](/CoRL2026/papers/p40/) · [All papers](#individual-paper-notes)

[FT-WBC: Learning Fault-Tolerant Whole-Body Control for Legged Loco-Manipulation](https://arxiv.org/abs/2606.24466)<br>
Yudong Zhong et al. · [Poster](/assets/corl2026/posters/CoRL26-P40-ADC77A02-DB1B-4ACB-9771-03AFCC003A36.webp)

**Abstract**<br>
How can a legged manipulator stay upright while moving its arm after an actuator fault? FT-WBC infers the affected joints from recent proprioception and adjusts the base posture requested by the arm policy. Simulated and physical tests with weak or locked joints show improved survival and preservation of usable workspace.

**Research implications**<br>
The feasible set can change inside the robot even when the room stays still. A planner that models only external obstacles misses that source of risk.

**Open research question**<br>
Would a policy conditioned on estimated capability recover faster than a downstream correction alone when the estimate arrives late?

<h3 id="how-much-evidence-is-enough">How much evidence is enough</h3>

<h4 id="p04">P04 · Limits of sampled reachability</h4>

[Full paper note](/CoRL2026/papers/p04/) · [All papers](#individual-paper-notes)

[On the Limits of Sampling-Based Reachability: Geometry, Dynamics, and Sample Complexity](https://arxiv.org/abs/2607.18606)<br>
Jixian Liu et al. · [Poster](/assets/corl2026/posters/CoRL26-P04-IMG_3823.webp)

**Abstract**<br>
Can a large collection of trajectories recover the boundary of every reachable state? The authors give conditions connecting probability coverage to geometric accuracy, including regularity of the initial set and Lipschitz dynamics. Under their problem class, matching upper and lower bounds grow exponentially with dimension and horizon. More strategic sampling improves constants in their experiments.

**Research implications**<br>
A rare, thin part of the reachable set can carry almost no probability and still matter for collisions. The theoretical result concerns set estimation under stated assumptions. It does not give a universal sample count for a learned policy.

**Open research question**<br>
Can task geometry justify a lower-dimensional safety state without hiding a rare collision? A system with a known safety boundary provides a reference for evaluating each reduction.

<h4 id="p11">P11 · Paired failure discovery</h4>

[Full paper note](/CoRL2026/papers/p11/) · [All papers](#individual-paper-notes)

[Coverage Aware Active Evaluation for Failure Discovery with Paired Systems](https://arxiv.org/abs/2608.13719)<br>
Anjali Parashar et al. · [Poster](/assets/corl2026/posters/CoRL26-P11-IMG_3858.webp)

**Abstract**<br>
How can a cheap simulator help spend a limited hardware testing budget? A local predictor learns where proxy failures disagree with target outcomes. A coverage criterion then selects plausible cases that explore different kinds of failure. Across driving, manipulation and quadruped tracking, the authors report finding up to twice as many failures as competing sampling methods.

**Research implications**<br>
Adaptive search deliberately selects difficult scenarios. Estimating the population failure rate requires a separate representative sample.

**Open research question**<br>
Can [StressDream](#r06) supply useful candidate failures for this method? Validate the fraction that reproduce and the distinct causes they reveal.

[Back to the four genres](#browse-by-research-question) · [Research agenda](#research-agenda)

<h2 id="vlms-and-vlas">VLMs and VLAs</h2>

<details class="corl-detail" markdown="1">
<summary>Papers in this section</summary>

**Turning intent into a guidance signal**<br>
[VLS](/CoRL2026/papers/r03/) · [OmniGuide](/CoRL2026/papers/r02/) · [RoboMAP](/CoRL2026/papers/p06/) · [SPARC](/CoRL2026/papers/p28/)

**Steering a representation**<br>
[Dr. VLA](/CoRL2026/papers/p23/) · [FLEX](/CoRL2026/papers/p24/)

**Seeing the last few millimeters**<br>
[GeoAlign](/CoRL2026/papers/p14/) · [MotionVLA](/CoRL2026/papers/p09/) · [Spatially Conditioned Diffusion Policy](/CoRL2026/papers/p13/) · [Robot-DIFT](/CoRL2026/papers/p38/) · [MIND-Grasp](/CoRL2026/papers/p37/)

**Transferring intent between bodies**<br>
[DualSpace-VLA](/CoRL2026/papers/p08/) · [AirVLA](/CoRL2026/papers/p27/) · [IntentNav](/CoRL2026/papers/p07/)

</details>

A vision–language model (VLM) can identify a target, specify a spatial relation or interpret a correction. A vision–language–action model (VLA) converts this information into motion. **Which representation best connects reasoning to control?** A controlled comparison would vary the information supplied to a fixed motor policy.

<h3 id="turning-intent-into-a-guidance-signal">Turning intent into a guidance signal</h3>

<h4 id="r03">R03 · VLS</h4>

[Full paper note](/CoRL2026/papers/r03/) · [All papers](#individual-paper-notes)

[VLS: Steering Pretrained Robot Policies via Vision–Language Models](https://arxiv.org/abs/2602.03973)<br>
Shuo Liu et al. · **Core comparison** · Additional CoRL reading

**Abstract**<br>
How can a frozen policy respond when the instruction or layout changes? Vision-Language Steering extracts 3D keypoints from RGB-D data and asks a VLM to write differentiable, stage-specific reward functions. Gradients flow through the resulting tensor operations. Sampling combines diverse initialization, reward gradients and particle resampling. In the CALVIN ablation, removing gradient guidance hurt success most. More candidates improved performance at a latency cost.

**Research implications**<br>
The generated reward program exposes the selected objects, coordinate frame and sign of each reward. These details help distinguish reward errors from policy failures. Figure 5 awards partial credit for grasping, so its physical scores need care when comparing against strict completion.

**Open research question**<br>
Can a cached reward program survive a change of object location? A controlled evaluation could compare updated keypoints, a regenerated program and a hand-written reference reward.

<h4 id="r02">R02 · OmniGuide</h4>

[Full paper note](/CoRL2026/papers/r02/) · [All papers](#individual-paper-notes)

[OmniGuide: Universal Spatial Guidance Fields for Enhancing Generalist Robot Policies](https://arxiv.org/abs/2603.10052)<br>
Yunzhou Song et al. · **Core comparison** · Additional CoRL reading · [Project](https://omniguide.github.io/)

**Abstract**<br>
Can geometry, semantic targets and a human example share one steering mechanism? OmniGuide maps estimated clean actions into 3D using differentiable kinematics. It then adjusts the sampler with clipped gradients from spatial energies. A point-cloud distance field repels the arm from clutter, a grounded target draws the gripper close, and aligned wrist positions can suggest a route. The authors test π₀.₅ on hardware and GR00T N1.6 in RoboCasa.

**Research implications**<br>
The common 3D frame makes conflicting objectives visible. A target behind an obstacle can produce opposing gradients. A weighted sum encodes a preference, so final clearance still needs an independent check.

**Open research question**<br>
Can the system detect when attraction and repulsion cancel, then switch approach sides instead of increasing the strength of both terms?

<h4 id="p06">P06 · RoboMAP</h4>

[Full paper note](/CoRL2026/papers/p06/) · [All papers](#individual-paper-notes)

[More than a Point: Adaptive Affordance Heatmaps as VLM Grounding Interfaces for Robotics](https://arxiv.org/abs/2510.10912)<br>
Xinyu Shao et al. · [Poster](/assets/corl2026/posters/CoRL26-P06-IMG_3825.webp) · [Project](https://robo-map.github.io/)

**Abstract**<br>
What should “put it beside the bowl” mean to a controller? RoboMAP predicts a language-conditioned heatmap that represents a region and can retain several candidate locations. It learns from points, boxes and robot trajectories. The paper reports 82% success across 50 dual-arm tabletop trials with heatmap-guided segmentation and grasp proposals.

**Research implications**<br>
A region gives the planner room to choose a reachable point. The largest heatmap value may fall somewhere the robot cannot reach, and a high score alone says little about calibrated uncertainty.

**Open research question**<br>
Does retaining two disjoint regions improve safe placement compared with taking the maximum or centroid? An obstacle between the regions makes the centroid a useful failure case.

<h4 id="p28">P28 · SPARC</h4>

[Full paper note](/CoRL2026/papers/p28/) · [All papers](#individual-paper-notes)

[SPARC: Reliable Spatial Annotations from Robot Demonstrations at Scale](https://arxiv.org/abs/2606.13497)<br>
Nils Blank et al. · [Poster](/assets/corl2026/posters/CoRL26-P28-IMG_3890.webp)

**Abstract**<br>
Can existing robot demonstrations supply reliable spatial labels without exhaustive manual annotation? SPARC combines information across space and time to judge which object locations and interactions are trustworthy. Against detection-only baselines, it retains roughly three times as many examples at high precision on a benchmark of about 1,700 annotated demonstrations. The authors also evaluate downstream grounding and control in clutter.

**Research implications**<br>
The robot’s motion provides evidence of which object it actually manipulated. This produces a useful audit set for testing whether a language-derived reward points at the right thing.

**Open research question**<br>
Does reliability filtering discard occluded near-contact frames disproportionately? Retention rates by manipulation phase can reveal losses obscured by overall accuracy.

<h3 id="steering-a-representation">Steering a representation</h3>

<h4 id="p23">P23 · Dr. VLA</h4>

[Full paper note](/CoRL2026/papers/p23/) · [All papers](#individual-paper-notes)

[Sparse Autoencoders Reveal Interpretable and Steerable Features in VLA Models](https://arxiv.org/abs/2603.19183)<br>
Aiden Swann et al. · [Poster](/assets/corl2026/posters/CoRL26-P23-IMG_3872.webp)

**Abstract**<br>
Do hidden features encode reusable actions or memorize particular episodes? Sparse autoencoders decompose VLA activations into features. The authors measure reuse and then amplify or remove selected features in LIBERO and on DROID hardware. Some interventions produce corresponding movements or semantic changes, including effects that are difficult to prompt.

**Research implications**<br>
Causal intervention gives stronger evidence than a visualization of correlated activations. An interpretable feature can still alter several behaviors at once.

**Open research question**<br>
Can amplifying a “lift” feature increase clearance without changing object choice, closing time or grasp force? An explicit 3D waypoint provides a baseline.

<h4 id="p24">P24 · FLEX</h4>

[Full paper note](/CoRL2026/papers/p24/) · [All papers](#individual-paper-notes)

[Flexible Language-Guided Representation Editing for Adaptive Robot Behavior](https://arxiv.org/abs/2610.28893)<br>
Audrey Lee et al. · [Poster](/assets/corl2026/posters/CoRL26-P24-IMG_3873.webp)

**Abstract**<br>
How should a robot interpret successive corrections that change what matters? FLEX uses language to add a missing feature, broaden an overly specific one or mask an irrelevant one. Tests span 2D navigation, Franka manipulation and natural human feedback. The study finds that all three operations help keep task representations compact and transferable.

**Research implications**<br>
An instruction can retract an old preference. A system that only adds new reward terms can accumulate contradictions. FLEX provides a model for managing that history.

**Open research question**<br>
Can the editor retract an obsolete preference while preserving an independent physical constraint? Reversing the instruction order tests sensitivity to the sequence of corrections.

<h3 id="seeing-the-last-few-millimeters">Seeing the last few millimeters</h3>

<h4 id="p14">P14 · GeoAlign</h4>

[Full paper note](/CoRL2026/papers/p14/) · [All papers](#individual-paper-notes)

[GeoAlign: Beyond Semantics with State-Guided Spatial Alignment in VLA Models](https://arxiv.org/abs/2606.03240)<br>
Yizhi Chen et al. · [Poster](/assets/corl2026/posters/CoRL26-P14-IMG_3861.webp)

**Abstract**<br>
How can a VLA exploit geometry when deployed without a depth camera? GeoAlign trains an RGB branch with robot-domain depth supervision offline, then removes the depth head. Robot-state queries extract eight geometry tokens from the image features. The authors report 78.8% success across eight real ALOHA tasks and ablate both the supervision and the state-driven queries.

**Research implications**<br>
Offline depth supervision and live depth sensing serve different purposes. A learned geometric cue can help alignment without supplying a measured distance suitable for a safety constraint.

**Open research question**<br>
How does the gap between inferred and measured clearance change on transparent objects or after moving the camera?

<h4 id="p09">P09 · MotionVLA</h4>

[Full paper note](/CoRL2026/papers/p09/) · [All papers](#individual-paper-notes)

[MotionVLA: Injecting Geometric Motion into Vision-Language-Action Model](https://arxiv.org/abs/2606.08288)<br>
Shanglin Yuan et al. · [Poster](/assets/corl2026/posters/CoRL26-P09-IMG_3829.webp)

**Abstract**<br>
What should a manipulation policy remember about recent frames? MotionVLA represents recent motion as trajectories through time. Tokens from the current view retrieve relevant past motion, and trajectory supervision ties this memory to the action model. Simulated evaluations and preliminary physical rollouts show smoother, more direct long-horizon execution.

**Research implications**<br>
Motion history can distinguish two visually similar states in which an object is moving in opposite directions. This matters whenever a guidance field is computed from a delayed observation.

**Open research question**<br>
Does trajectory memory preserve the sign of motion through short occlusions, and how long before that memory becomes misleading?

<h4 id="p13">P13 · Spatially Conditioned Diffusion Policy</h4>

[Full paper note](/CoRL2026/papers/p13/) · [All papers](#individual-paper-notes)

[Spatially Conditioned Diffusion Policy: Learning Precise and Robust Manipulation with a Single RGB Camera](https://arxiv.org/abs/2606.14535)<br>
Seoyoon Kim et al. · [Poster](/assets/corl2026/posters/CoRL26-P13-IMG_3860.webp)

**Abstract**<br>
Can one fixed RGB camera support precise manipulation? SCDP extracts image features at several scales and samples them along intermediate end-effector paths during denoising. The evolving action proposal determines where the policy looks. Simulation results approach multi-camera baselines, and hardware tests include visual distractors.

**Research implications**<br>
The proposed trajectory is also an attention mechanism. An early wrong guess may direct later steps away from the evidence needed to correct it.

**Open research question**<br>
If the first proposal passes on the wrong side of a distractor, does parallel attention along a second candidate recover the right path?

<h4 id="p38">P38 · Robot-DIFT</h4>

[Full paper note](/CoRL2026/papers/p38/) · [All papers](#individual-paper-notes)

[Robot-DIFT: Correspondence-Sensitive Diffusion Features for Contact-Rich Robot Manipulation](https://arxiv.org/abs/2602.11934)<br>
Yu Deng et al. · [Poster](/assets/corl2026/posters/CoRL26-P38-IMG_3900.webp)

**Abstract**<br>
How can a controller preserve tiny pose changes that a semantic encoder might ignore? Robot-DIFT distills features from a noise-conditioned diffusion model into a deterministic, single-pass visual model. A multiscale readout combines object identity with boundaries and local correspondences. Backbone and readout swaps on contact-sensitive tasks isolate the value of both pieces.

**Research implications**<br>
Diffusion contributes perception here. This makes Robot-DIFT relevant even if the action generator is a conventional feedback controller.

**Open research question**<br>
With the policy and sampler held fixed, do better correspondences reduce first-contact pose error or only improve target selection?

<h4 id="p37">P37 · MIND-Grasp</h4>

[Full paper note](/CoRL2026/papers/p37/) · [All papers](#individual-paper-notes)

[MIND-Grasp: Multi-View Imagination-Guided Next-Best-Action Discovery for Occlusion-Aware Grasping](https://robomanip.github.io/mind-grasp/)<br>
Qilin Wu and Weichao Sun · [Poster](/assets/corl2026/posters/CoRL26-P37-IMG_3899.webp) · Author project page

**Abstract**<br>
How should a robot retrieve an object whose shape is partly or entirely hidden? MIND-Grasp hypothesizes the missing geometry, chooses viewpoints that reveal it and checks the return path for the gripper and grasped object together. The project reports improved collision-free withdrawal and shows failures when several hidden locations are plausible.

**Research implications**<br>
A successful grasp can lead to a failed extraction. The swept volume after grasping includes the object, which changes the geometry of the withdrawal.

**Open research question**<br>
When does an additional viewpoint improve grasp planning? The reduction in failed withdrawals must justify the extra observation time.

<h3 id="transferring-intent-between-bodies">Transferring intent between bodies</h3>

<h4 id="p08">P08 · DualSpace-VLA</h4>

[Full paper note](/CoRL2026/papers/p08/) · [All papers](#individual-paper-notes)

[DualSpace-VLA: Coupling Cartesian-Space Motion Intent with Joint-Space Execution in Vision-Language-Action Policies](https://openreview.net/forum?id=X2mRYIgshj)<br>
Yanan Hao et al. · [Poster evidence](/assets/corl2026/posters/CoRL26-P08-IMG_3827.webp) · Results transcribed from the photo

**Abstract**<br>
Can Cartesian intent guide a policy that executes directly in joint space? A sequence of end-effector intent tokens conditions joint-action generation, with forward kinematics enforcing agreement during training. On 14 RoboTwin bimanual tasks, the poster reports 48.7% versus 35.0% success on Easy and 25.3% versus 17.5% on Hard relative to a joint-only variant.

**Research implications**<br>
The representation used for guidance can differ from the command sent to the motors. Forward kinematics supplies a consistency check during training without online inverse kinematics.

**Open research question**<br>
Does a new Cartesian repulsion term change elbow clearance in the intended direction? The relevant measurements are hand clearance and minimum clearance across the entire arm.

<h4 id="p27">P27 · AirVLA</h4>

[Full paper note](/CoRL2026/papers/p27/) · [All papers](#individual-paper-notes)

[π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](https://arxiv.org/abs/2603.25038)<br>
Johnathan Tucker et al. · [Poster](/assets/corl2026/posters/CoRL26-P27-IMG_3882.webp)

**Abstract**<br>
Which parts of a manipulation VLA survive transfer to an aerial platform? The authors separate visual transfer from flight dynamics, generate synthetic navigation examples and inject payload-aware physics into flow sampling. Across a larger study of 460 physical experiments, the guidance intervention raises pick-and-place success from 23% to 50%. The navigation experiments examine a separate data intervention.

**Research implications**<br>
The paper separates learning where to go from generating actions that the platform can carry out. The remaining failures make a strong case for reporting the two stages separately.

**Open research question**<br>
How quickly does the benefit disappear when the assumed payload differs from the actual payload?

<h4 id="p07">P07 · IntentNav</h4>

[Full paper note](/CoRL2026/papers/p07/) · [All papers](#individual-paper-notes)

[IntentNav: Learning Spatial-Visual Object Navigation from Human Demonstrations](https://arxiv.org/abs/2606.08029)<br>
Yuxin Cai et al. · [Poster](/assets/corl2026/posters/CoRL26-P07-IMG_3826.webp)

**Abstract**<br>
Can human search demonstrations teach a VLM which unexplored region to visit? IntentNav labels the frontier that best explains a person’s subsequent motion. A top-down map records explored space, and first-person visual memory helps the VLM choose among candidates. The authors report strong object-navigation results and transfer the selection policy to wheeled, quadruped and humanoid robots.

**Research implications**<br>
Selecting a frontier leaves embodiment-specific motion to a separate controller. [WAM-Nav](#p05) learns visual prediction and trajectory generation together.

**Open research question**<br>
If the best semantic frontier is unreachable, can feedback from the local planner prevent the VLM from choosing it again?

[Back to the four genres](#browse-by-research-question) · [Research agenda](#research-agenda)

<h2 id="world-models">World models</h2>

<details class="corl-detail" markdown="1">
<summary>Papers in this section</summary>

**Testing what a latent state knows**<br>
[Prediction over reconstruction](/CoRL2026/papers/p30/) · [Partially observable safety](/CoRL2026/papers/p33/) · [DepthWorld](/CoRL2026/papers/p29/) · [RoFacto](/CoRL2026/papers/p31/)

**Predicting only as far as control needs**<br>
[LaWAM](/CoRL2026/papers/p19/) · [WAM-Nav](/CoRL2026/papers/p05/) · [Hierarchical latent planning](/CoRL2026/papers/p34/)

**Using imagined trajectories for learning**<br>
[Chunk-wise policy optimization](/CoRL2026/papers/p10/) · [Coupled world models](/CoRL2026/papers/p32/)

**Searching for failures and learning from them**<br>
[StressDream](/CoRL2026/papers/r06/) · [SafeDojo](/CoRL2026/papers/r07/)

</details>

**Which prediction would change the robot’s next action?** A world model predicts how a scene evolves. A world–action model (WAM) couples that prediction to action generation. In this selection, the strongest reason to predict the future is to distinguish candidate actions that look equally good in the present.

<h3 id="testing-what-a-latent-state-knows">Testing what a latent state knows</h3>

<h4 id="p30">P30 · Prediction over reconstruction</h4>

[Full paper note](/CoRL2026/papers/p30/) · [All papers](#individual-paper-notes)

[What Makes Video World Model Latents Action-Relevant: Prediction over Reconstruction](https://arxiv.org/abs/2606.07687)<br>
Jewon Yeom et al. · [Poster](/assets/corl2026/posters/CoRL26-P30-IMG_3892.webp)

**Abstract**<br>
Which video representations retain the motion needed for control? The authors train comparable probes to recover actions from latent observations across image, video, diffusion and autoencoder models. Some models decode sharp images while revealing little about the action. Much of the advantage comes from temporal video pretraining, with a smaller additional benefit from explicit latent prediction.

**Research implications**<br>
An inverse-dynamics probe asks what action explains a transition. It is a better diagnostic of motion information than image quality alone, but it cannot establish that the model predicts a future hazard.

**Open research question**<br>
Can the same latent state distinguish a near miss from a collision two control cycles in advance, after matching scenes for visual similarity?

<h4 id="p33">P33 · Partially observable safety</h4>

[Full paper note](/CoRL2026/papers/p33/) · [All papers](#individual-paper-notes)

[How Well Do Latent World Models Understand Partially Observable Safety Constraints?](https://arxiv.org/abs/2510.06492)<br>
Matthew Kim et al. · [Poster](/assets/corl2026/posters/CoRL26-P33-IMG_3895.webp)

**Abstract**<br>
Can a latent model tell whether a state is dangerous now, and can it predict danger before it happens? Kim and colleagues distinguish missing current information from poor forecasts. Their hardware studies use heating and pouring tasks, privileged sensor supervision and conformal threshold calibration. In Table 4, both calibrated controllers triggered fallback in 86% of filled-bottle trials. With an empty bottle, the multimodal model allowed the harmless pour in 60% of trials versus 18% for RGB alone.

**Research implications**<br>
The revealing comparison is the empty bottle. Both filters restrict risky motions at similar rates, but one gives the robot substantially more freedom when the motion is harmless. Section 5.2 and Appendix 8.1 specify exactly what is calibrated.

**Open research question**<br>
If steering changes which actions a controller proposes, do thresholds calibrated on the original proposals still work? Re-evaluate the score distribution on unsafe examples from each steering method.

<aside class="corl-aside" markdown="1">
<strong>Two different conditional probabilities in P33</strong>

The authors use 50 spill trajectories for calibration and target a false acceptance rate of 0.12. Under exchangeability, the target is <span markdown="0">\(P(\text{accept}\mid\text{would spill})\)</span>. The risk a user often wants is <span markdown="0">\(P(\text{would spill}\mid\text{accept})\)</span>. Computing that second quantity also requires the prevalence of unsafe proposals and the overall acceptance rate. A new sampler can change both. The observed 14% filled-bottle pour rate is a finite test result with uncertainty.

</aside>

<h4 id="p29">P29 · DepthWorld</h4>

[Full paper note](/CoRL2026/papers/p29/) · [All papers](#individual-paper-notes)

[DepthWorld: 3D World Model for Robot Manipulation](https://arxiv.org/abs/2610.08780)<br>
Jai Bardhan et al. · [Poster](/assets/corl2026/posters/CoRL26-P29-IMG_3891.webp)

**Abstract**<br>
Can a video model predict geometry consistently across views? The authors recalibrate DROID demonstrations by sharing robot parameters across episodes and estimating scene-specific camera transforms. DepthWorld then predicts multiview RGB and metric depth together. At equal training budget, depth supervision also improves RGB reconstruction by 1.48 dB PSNR over an RGB-only baseline.

**Research implications**<br>
Metric depth makes clearance measurable in a predicted scene. The reported image-quality improvement alone leaves the error in the smallest predicted gap unresolved.

**Open research question**<br>
Is predicted minimum clearance systematically optimistic near thin obstacles? Condition the error on distance, surface type and viewpoint.

<h4 id="p31">P31 · RoFacto</h4>

[Full paper note](/CoRL2026/papers/p31/) · [All papers](#individual-paper-notes)

[Robot-Factored World Models via Robot Rendering](https://arxiv.org/abs/2607.22535)<br>
Byungjun Kim et al. · [Poster](/assets/corl2026/posters/CoRL26-P31-IMG_3893.webp)

**Abstract**<br>
What should a learned simulator delegate to known robot geometry? RoFacto rolls commands through the controller and kinematics without scene contact, renders that nominal motion and asks a video model to predict the scene response. The rendered representation improves over vector action conditioning and supports transfer to unseen bodies and retargeted demonstrations.

**Research implications**<br>
The nominal robot motion provides an explicit reference. Differences between nominal and realized motion should grow precisely where contact becomes important.

**Open research question**<br>
Can divergence from the nominal rendering flag an impending contact, or does the predictor keep copying the nominal path through a blocked object?

<h3 id="predicting-only-as-far-as-control-needs">Predicting only as far as control needs</h3>

<h4 id="p19">P19 · LaWAM</h4>

[Full paper note](/CoRL2026/papers/p19/) · [All papers](#individual-paper-notes)

[LaWAM: Latent World Action Models for Efficient Dynamics-Aware Robot Policies](https://arxiv.org/abs/2606.15768)<br>
Jialei Chen et al. · [Poster](/assets/corl2026/posters/CoRL26-P19-IMG_3868.webp)

**Abstract**<br>
Can a policy benefit from looking ahead without rendering future video? LaWAM reuses the forward component of a latent action model to predict compact future visual features. Those features serve as subgoals for action generation. The authors report 187 ms per predicted chunk and up to a 24-fold latency reduction against pixel-generating WAMs in their setup.

**Research implications**<br>
Compute saved on rendering could fund additional action candidates or a new observation. A chunk prediction time needs the chunk duration and scheduling scheme before it can be interpreted as control frequency.

**Open research question**<br>
Which is more valuable at equal wall-clock cost, predicting three candidate futures or refreshing one future after receiving a new observation?

<h4 id="p05">P05 · WAM-Nav</h4>

[Full paper note](/CoRL2026/papers/p05/) · [All papers](#individual-paper-notes)

[WAM-Nav: Asymmetric Latent World-Action Modeling for Unified Visual Navigation](https://arxiv.org/abs/2606.04907)<br>
Ning Yang et al. · [Poster](/assets/corl2026/posters/CoRL26-P05-IMG_3824.webp)

**Abstract**<br>
Do action and visual predictions need equally long horizons? A shared diffusion transformer produces a long action sequence together with shorter visual foresight. Motion history and observations support image goals, point goals and exploration. The authors report 85% average success in their zero-shot physical deployment across indoor and outdoor settings.

**Research implications**<br>
A short reliable visual forecast can shape a longer motion proposal. The unobserved tail remains a proposal that should be reconsidered as new information arrives.

**Open research question**<br>
Does shortening the forecast help because it limits prediction drift, or simply because the robot replans sooner? Holding the replanning rate constant isolates the effect of forecast length.

<h4 id="p34">P34 · Hierarchical latent planning</h4>

[Full paper note](/CoRL2026/papers/p34/) · [All papers](#individual-paper-notes)

[Hierarchical Planning with Latent World Models](https://arxiv.org/abs/2604.03208)<br>
Wancong Zhang et al. · [Poster](/assets/corl2026/posters/CoRL26-P34-IMG_3896.webp)

**Abstract**<br>
Can a world model plan toward a distant goal image without searching over every motor command? HWM learns dynamics at multiple timescales in one latent space. Coarse actions lead to subgoals for a short-horizon planner. On the reported Franka pick-and-place test, the hierarchy reached 70% success versus 0% for single-level planning.

**Research implications**<br>
A subgoal can look appropriate in feature space while being difficult to reach safely. The lower-level controller needs a way to reject a subgoal and request another.

**Open research question**<br>
Does screening coarse subgoals for local feasibility prevent dead ends enough to justify the added compute? The comparison requires equal total planning time for both planners.

<h3 id="using-imagined-trajectories-for-learning">Using imagined trajectories for learning</h3>

<h4 id="p10">P10 · Chunk-wise policy optimization</h4>

[Full paper note](/CoRL2026/papers/p10/) · [All papers](#individual-paper-notes)

[Chunk-wise Model-based Policy Optimization](https://arxiv.org/abs/2610.14564)<br>
Weixi Song et al. · [Poster](/assets/corl2026/posters/CoRL26-P10-IMG_3857.webp)

**Abstract**<br>
Can a policy train against a learned dynamics model without repeatedly rolling it forward? A chunk actor predicts several actions at once. A matching world model evaluates the corresponding imagined segment in one forward pass, allowing value-based optimization without a long recurrent gradient chain. Experiments cover 19 HumanoidBench tasks and a quadruped walking on two legs.

**Research implications**<br>
This changes the training computation. Its main comparison with [hierarchical planning](#p34) is where the future is used, during parameter updates or during each decision.

**Open research question**<br>
Can a chunk model score the final state correctly while overlooking a brief intermediate collision? Add time-resolved violation labels to the evaluation.

<h4 id="p32">P32 · Coupled world models</h4>

[Full paper note](/CoRL2026/papers/p32/) · [All papers](#individual-paper-notes)

[Coupled Local and Global World Models for Efficient First Order RL](https://arxiv.org/abs/2602.06219)<br>
Joseph Amigo et al. · [Poster](/assets/corl2026/posters/CoRL26-P32-IMG_3894.webp)

**Abstract**<br>
How can a large diffusion simulator provide useful policy gradients affordably? A high-capacity world model generates the forward trajectory. A smaller latent model approximates local derivatives for policy improvement. The authors report better sample efficiency than PPO on Push-T and also test egocentric quadruped manipulation.

**Research implications**<br>
Matching future frames and matching local derivatives are separate objectives. A good simulator can still supply a misleading gradient near a transition from sliding to sticking.

**Open research question**<br>
How often does the surrogate gradient agree in sign with a finite-difference estimate from the larger model, especially at first contact?

<h3 id="searching-for-failures-and-learning-from-them">Searching for failures and learning from them</h3>

<h4 id="r06">R06 · StressDream</h4>

[Full paper note](/CoRL2026/papers/r06/) · [All papers](#individual-paper-notes)

[StressDream: Steering Video World Models for Robust Policy Evaluation and Improvement](https://arxiv.org/abs/2606.00267)<br>
Junwon Seo et al. · Additional CoRL reading

**Abstract**<br>
Can one find adverse yet plausible futures without sampling huge numbers of videos? StressDream optimizes the initial noise of a diffusion world model using a VLM objective for a specified event and a plausibility term to limit unrealistic outcomes. The study applies the method to driving and robotic manipulation for evaluation and policy improvement.

**Research implications**<br>
Golden Ticket changes what the robot proposes. StressDream changes what the evaluator imagines for a proposed action. A discovered failure is a candidate for testing, and the search frequency cannot estimate its natural probability.

**Open research question**<br>
Do the high-impact futures replay in a separate simulator or on held-out real trajectories? An independent evaluator would help detect artifacts of the generating model.

<h4 id="r07">R07 · SafeDojo</h4>

[Full paper note](/CoRL2026/papers/r07/) · [All papers](#individual-paper-notes)

[SafeDojo: Safe Reinforcement Learning for VLA via Interactive World Model](https://arxiv.org/abs/2606.20698)<br>
Kai Tang et al. · Additional CoRL reading

**Abstract**<br>
Can simulated consequences train a VLA to complete tasks with fewer unsafe contacts? SafeDojo combines an interactive video world model, a visual task-success scorer and a separate contact predictor. A constrained reinforcement-learning update balances the signals. It improves safe success by 8.25 percentage points over the strongest baseline on SafeLIBERO Level I, is competitive on zero-shot Level II and is evaluated on five Franka tasks.

**Research implications**<br>
Separating reward and safety makes disagreements measurable. Both signals can still inherit the world model’s blind spots. [The observability study](#p33) illustrates why imagined contacts need independent verification.

**Open research question**<br>
After optimization, does independent contact detection agree with the learned safety head as often as it did before training? Disagreement on states frequently visited by the updated policy is particularly informative.

[Back to the four genres](#browse-by-research-question) · [Research agenda](#research-agenda)

<h2 id="sources-and-scope">Sources and scope</h2>

The [inventory](/CoRL2026/posters/) links each poster to the [official CoRL 2026 program](https://www.corl.org/program/accepted-papers). A [community paper index](https://studeas.github.io/corl-2026-papers/) provided additional preprint references. Titles follow the conference program where versions differ. **R01** is a related preprint outside the matched program. The other six R papers appear in the program.

The collection includes **118 figures, algorithm listings and tables from 45 PDFs**. Each extract links to its source page. The accompanying notes explain how each visual relates to the research question. Technical results for [DualSpace-VLA](/CoRL2026/papers/p08/) and [AgileDP](/CoRL2026/papers/p20/) come from the conference posters. The additional graphics in AgileDP and [MIND-Grasp](/CoRL2026/papers/p37/) come from the [AgileDP](https://kist-pier.github.io/AgileDP/) and [MIND-Grasp](https://robomanip.github.io/mind-grasp/) project pages. The three corresponding OpenReview PDFs were unavailable.

[Back to Chosen Papers](#chosen-papers) · [Research agenda](#research-agenda) · [Poster inventory](/CoRL2026/posters/)
