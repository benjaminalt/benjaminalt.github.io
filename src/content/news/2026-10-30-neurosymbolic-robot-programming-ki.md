---
title: "Neurosymbolic Robot Programming: Dissertation Abstract in KI - Künstliche Intelligenz"
date: 2026-10-30 12:00:00-0000
---

My article ["Neurosymbolic Robot Programming" ↗](/assets/pdf/nrp_KI26.pdf) has been [published](https://doi.org/10.1007/s13218-026-00930-2) in the Dissertation and Habilitation Abstracts section of [KI - Künstliche Intelligenz](https://link.springer.com/journal/13218). It is a three-page, open-access summary of my [PhD dissertation](https://doi.org/10.26092/elib/3727).

Robots that assist people need to learn models of the world and optimise their own behaviour, but people also need to understand and control them to ensure safe execution. Deep learning serves the first requirement and symbolic programs serve the second. The dissertation connects the two by treating robot programs as predictive models of robot tasks.

The central representation is the Neurosymbolic Robot Program, which pairs a human-readable source program with a *shadow program*, a differentiable surrogate that mirrors the source program's structure and predicts its execution outcomes. Because the shadow program is built automatically from the source program, existing robot programs become optimisable. [Shadow Program Inversion](https://arxiv.org/abs/2103.14452) propagates gradients of a task-level objective through the shadow program and writes the optimised parameters back to the source program, which stays auditable. Its extension [SPI-DP](https://arxiv.org/abs/2409.08678) adds a differentiable motion planner, and improved task success by up to 186% and reduced cycle times by up to 75% on a poka-yoke quality assurance task.

For creating the source programs in the first place, the MetaWizard family of systems reasons over knowledge bases that combine symbolic and subsymbolic information. It synthesises programs from [VR demonstrations](https://arxiv.org/abs/2306.02739) in retail assistance tasks and from [natural-language dialogue](https://arxiv.org/abs/2402.16542) in industrial surface treatment, and a third variant uses pretrained LLMs for task reasoning.

The article closes with follow-up work on conditioning shadow programs on camera images with [multimodal transformers](https://arxiv.org/abs/2407.15660), and on combining LLM reasoning with structured knowledge in [LODGE](https://arxiv.org/abs/2505.13497).
