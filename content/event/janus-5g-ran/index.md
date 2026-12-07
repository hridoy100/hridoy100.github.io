---
title: 'Janus: Taking 5G RAN Analytics and Control to a New Level'

event: CS:4630 Mobile Computing, University of Iowa
event_url:

location: University of Iowa
address:
  city: Iowa City
  region: IA
  country: United States

summary: Paper presentation on Janus (ACM MobiCom 2023), which runs verified, time-limited eBPF codelets inside the 5G vRAN for real-time analytics and control.
abstract: "Presented the ACM MobiCom 2023 paper by Foukas, Radunovic, Balkwill and Lai. Today's O-RAN RAN Intelligent Controller (RIC) only sees small KPI summaries every tens of milliseconds, too slow for the real-time layers of the RAN (MAC and PHY must react in about 1 ms and 125 µs). Janus brings the eBPF idea from the Linux kernel into the virtualized RAN: small codelets are loaded at hooks inside the vRAN, checked by a verifier, and patched with timing checkpoints so they can never overrun their deadline and crash the base station. The talk covers the 5G RAN architecture, the design of Janus, how it places runtime checkpoints, its evaluation on a commercial-grade 5G vRAN with 18 example applications, and its limitations."

# Talk start and end times.
#   End time can optionally be hidden by prefixing the line with `#`.
date: '2026-12-07'
date_end: '2026-12-07'
all_day: true

# Schedule page publish date (NOT talk date).
publishDate: '2026-12-07'

authors:
  - admin

tags:
  - Talk
  - 5G
  - Mobile Computing

# Is this a featured talk? (true/false)
featured: false

image:
  caption: 'Title slide'
  focal_point: Center

links:
  - type: slides
    url: /uploads/janus-5g-ran-slides.pdf
  - type: custom
    label: 'Paper (ACM MobiCom 2023)'
    url: https://doi.org/10.1145/3570361.3592493

slides: ""

projects: []
---

Paper presentation for **CS:4630 Mobile Computing** at the **University of Iowa** on *Janus: Taking 5G RAN Analytics and Control to a New Level* (Foukas, Radunovic, Balkwill, Lai, **ACM MobiCom 2023**).

**Topics covered:**

- How the 5G Radio Access Network is split into radio, distributed and centralized units, and why O-RAN opens it up to multiple vendors
- Why today's RAN Intelligent Controller is too slow and too rigid for real-time control
- How Janus runs small eBPF codelets inline in the vRAN, with a verifier for memory safety and timing checkpoints that stop any codelet that overruns its budget
- Evaluation on a 5G vRAN testbed with 18 monitoring, inference and control codelets, and the paper's limitations

The deck includes "easter egg" questions along the way for the audience.
