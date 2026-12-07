---
title: Reinforcement Learning
summary: Reinforcement learning of driving policies in closed loop.
order: 2
topics:
  - Closed-loop RL fine-tuning of imitation-learned planners
  - Reactive multi-agent simulation
  - Vehicle-in-the-loop validation
figures:
  - src: ../../assets/research/closed-loop-rl-finetuning.png
    alt: Pipeline from dataset to reactive closed-loop simulation and evaluation, with a vehicle-in-the-loop simulation view
    caption: Closed-loop reinforcement fine-tuning
  - src: ../../assets/research/rl-adaptive-sensing.png
    alt: RL policy network that selects discrete sensing actions from observation features and environment feedback
    caption: RL policy for adaptive sensor data selection
---

Policies trained only on logged data drift once their own actions change what happens next. We train and fine-tune driving policies in closed loop, against reactive agents, so that what the policy learns matches how it will actually be used.
