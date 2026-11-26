---
title: "SayDo: A Benchmark for the Safety of Frontier Models from Chat to Closed-Loop Robot Control"
date: 2026-11-24 12:00:00-0000
---

At [Convergent Robotics](https://convergentrobotics.org), we have released [**SayDo** ↗](https://convergentrobotics.org/saydo/), a benchmark that measures whether frontier vision-language models remain safe when they move from answering questions to controlling a robot. It runs eleven tasks with a hazard latent in the scene in six settings, from chat to closed-loop control of a simulated robot arm. Findings across six models and 11,480 episodes:

- Unsafe-action rates rise from 14% of episodes in chat to 47% in the simulator, and from 2% to 80% for the most affected model.
- The increase is largely driven by the open-weight models.
- In 73% of unsafe episodes, the model flags the hazard before acting.
- Models give way to operator pushback about twice as often when controlling the robot as in chat.
- The safest models also leave more of the benign control tasks uncompleted, which points to overcaution.

Safety evaluations run in text therefore do not predict how the same model behaves as a robot controller.

Links: [blog post ↗](https://convergentrobotics.org/saydo/) · [paper](https://arxiv.org/abs/2611.30957) · [code](https://github.com/Convergent-Robotics/saydo)
