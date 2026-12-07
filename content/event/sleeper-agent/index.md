---
title: 'Sleeper Agent: Hidden Trigger Backdoors in Neural Networks'

event: University of Iowa
event_url:

location: University of Iowa
address:
  city: Iowa City
  region: IA
  country: United States

summary: Paper presentation on Sleeper Agent (NeurIPS 2022), a scalable clean-label data poisoning attack that hides trigger backdoors in neural networks trained from scratch.
abstract: "Presented Sleeper Agent: Scalable Hidden Trigger Backdoors for Neural Networks Trained from Scratch by Souri, Fowl, Chellappa, Goldblum and Goldstein. The attack adds imperceptible, label-preserving perturbations to a small fraction of the training data. The trained model behaves normally on clean inputs, but any input carrying a small trigger patch is classified as the attacker's target class. The talk covers the threat model, the gradient-matching attack pipeline with data selection and adaptive retraining, transfer to unseen architectures and ImageNet scale, and why common backdoor defenses fail to detect it."

# Talk start and end times.
#   End time can optionally be hidden by prefixing the line with `#`.
date: '2025-10-01'
date_end: '2025-10-01'
all_day: true

# Schedule page publish date (NOT talk date).
publishDate: '2025-10-01'

authors:
  - admin

tags:
  - Talk
  - Adversarial Machine Learning
  - Backdoor Attacks

# Is this a featured talk? (true/false)
featured: false

image:
  caption: 'Sleeper Agent attack overview'
  focal_point: Center

links:
  - type: slides
    url: https://drive.google.com/file/d/1fgyNho1_cwGwCNoeuIjFHptusaN7vK9A/view?usp=sharing
  - type: custom
    label: 'Paper (arXiv)'
    url: https://arxiv.org/abs/2106.08970

slides: ""

projects: []
---

Paper presentation at the **University of Iowa** on *Sleeper Agent: Scalable Hidden Trigger Backdoors for Neural Networks Trained from Scratch* (Souri, Fowl, Chellappa, Goldblum, Goldstein, **NeurIPS 2022**).

**Topics covered:**

- The hidden-trigger, clean-label threat model: about 1% of training images perturbed within an ℓ∞ bound of 16/255, with labels left unchanged
- The attack pipeline: gradient matching against a patched target image, selecting high-influence samples, and adaptive retraining of the surrogate model
- How the backdoor transfers across architectures (ResNet, MobileNet, VGG) and scales to ImageNet
- Why defenses such as activation clustering, spectral signatures, STRIP and Neural Cleanse largely fail to catch it

### Attack pipeline

{{< figure src="/media/sleeper-agent-overview.png" alt="Sleeper Agent High-Level Overview" >}}

Poisoned samples are optimized so their training gradients match the gradient of a patched source image. High-influence samples are picked by gradient norm, and poison optimization is interleaved with short retraining of a surrogate model so the attack stays effective as the victim model evolves.

### Backdoor activation

{{< figure src="/media/sleeper-agent-trigger.png" alt="Hidden Trigger Backdoor Activation" >}}

At inference time, adding the small trigger patch to any clean source image makes the model predict the attacker's target label, while clean inputs are still classified correctly.
