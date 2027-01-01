---
# Display name
title: Raihanul Alam Hridoy

# Full name (for SEO)
first_name: Raihanul
last_name: Alam Hridoy

# Status emoji
status:
  icon: ☕️

superuser: true
highlight_name: true

# Role/position/tagline
role: Graduate Researcher in Computer Science

# Headline numbers shown as a strip in the homepage hero
# (rendered by layouts/_partials/hbx/blocks/resume-biography-3/block.html).
highlights:
  - value: '280+'
    label: Google Scholar citations
    url: https://scholar.google.com/citations?user=hk_I6_IAAAAJ&hl=en
  - value: '10+'
    label: publications in ML, HCI and bioinformatics
    url: /publication/
  - value: '5 yrs'
    label: building production software in industry
    url: /experience/

#avatar:
#  image: avatar.jpg
#  resize: "350x350 q90"
  
# Organizations/Affiliations
organizations:
  - name: University of Iowa – Dept. of Computer Science
    url: https://cs.uiowa.edu/

# Social network links
profiles:
  - icon: at-symbol
    url: '#email'
    label: E-mail Me
  - icon: brands/github
    url: https://github.com/hridoy100
  - icon: brands/linkedin
    url: https://www.linkedin.com/in/raihanul-alam-hridoy-861394187
  - icon: academicons/google-scholar
    url: https://scholar.google.com/citations?user=hk_I6_IAAAAJ&hl=en
  - icon: brands/facebook
    url: https://www.facebook.com/hridoy100/
  - icon: brands/youtube
    url: https://www.youtube.com/@RaihanulAlamHridoyOfficial

interests:
  - AI & Machine Learning
  - Human-Centered Computing
  - Software Engineering & Security

education:
  - area: Computer Science
    institution: University of Iowa (UIOWA)
    logo: logos/uiowa.svg
    date_start: 2025-08-01
  - area: BSc in Computer Science and Engineering
    institution: Bangladesh University of Engineering and Technology (BUET)
    logo: logos/buet.svg
    date_start: 2016-02-27
    date_end: 2021-02-26
    summary: |
      Thesis on Bioinformatics algorithms (advisor: Prof. Md Saidur Rahman).  
      Published at the 12th ICECE (IEEE).
      
    button:
      text: 'Read Thesis'
      url: 'https://drive.google.com/file/d/1DJrtyWmpwX_Hjfec64XAwL05J-O-8GnP/view?usp=sharing'
      icon: eye

work:
  - position: Graduate Teaching Assistant
    company_name: University of Iowa
    date_start: 2025-08-01
    summary: |
      - CS 2230: Data structures (Fall 2025)
      - CS 2230: Data structures (Spring 2026)
  - position: Software Engineer L2
    company_name: Tekarsh – MarginEdge
    date_start: 2022-09-01
    date_end: 2025-07-31
    summary: |
      - Built ML-driven automation tools for restaurant management.  
      - Migrated core modules to React, integrated Auth0 MFA, and optimized ordering workflows with AWS Lambda & Step Functions.
  - position: Software Engineer
    company_name: REVE Systems
    date_start: 2020-01-01
    date_end: 2022-08-25
    summary: |
      - Developed high-speed billing and IVR systems (10K+ TPS).  
      - Optimized server performance and memory overhead.
  - position: Co-Founder
    company_name: Sohopathi (Mainframe Labs)
    date_start: 2017-09-01
    date_end: 2019-11-01
    summary: |
      - Co-led a peer-to-peer learning platform for 5,000+ students.  
      - Partnered with A2I & “10 Minute School”; selected for GP Pre-Accelerator.

skills:
  - name: Technical Skills
    items:
      - name: Java
        description: ''
        icon: code-bracket
      - name: Python
        description: ''
        icon: code-bracket
      - name: JavaScript / TypeScript
        description: ''
        icon: code-bracket
      - name: React & Spring Boot
        description: ''
        icon: code-bracket
      - name: AWS & PostgreSQL
        description: ''
        icon: circle-stack
      - name: Machine Learning
        description: ''
        icon: chart-bar
  - name: Hobbies
    color: '#eeac02'
    color_border: '#f0bf23'
    items:
      - name: Coding
        description: ''
        icon: code-bracket
      - name: Reading
        description: ''
        icon: person-simple-walk

languages:
  - name: Bengali
    percent: 100
  - name: English
    percent: 85

awards:
  - title: Best Paper Honorable Mention – ACM CHI 2021
    date: '2021-11-25'
    date_start: '2021-11-25'
    awarder: ACM CHI Conference
    url: /publication/sultana-2021-unmochon/
    summary: For _Unmochon_, a tool to combat online sexual harassment. Given to the top 5% of CHI papers.
  - title: 1st Runner-up – 7th NSysS Poster Competition
    date: '2020-11-09'
    date_start: '2020-11-09'
    awarder: NSysS 2020, BUET
    url: /event/nsyss/
    summary: _A Heuristic for Maximum Greedy Consensus Tree Problem_, later published at IEEE ICECE 2022.
  - title: Udvash Merit Scholarship
    date: '2015-12-31'
    date_start: '2015-12-31'
    awarder: Udvash
    url: /event/udvash-scholarship/
  - title: Runner-up – National Science Olympiad
    date: '2015-11-29'
    date_start: '2015-11-29'
    awarder: Bangladesh Academy of Sciences
    url: /event/national-science-olympiad/
  - title: 15th Nationwide – BUET Admission Test
    date: '2015-11-27'
    date_start: '2015-11-27'
    awarder: BUET
  - title: National Finalist & Medalist – Bangladesh Physics Olympiad
    date: '2014-12-01'
    date_start: '2014-12-01'
    awarder: Bangladesh Physics Olympiad
    url: /event/physics-olympiad/
  - title: National Finalist – Bangladesh Chemistry Olympiad
    date: '2013-02-01'
    date_start: '2013-02-01'
    awarder: DU

---

I'm a graduate researcher in Computer Science at the University of Iowa, working on Artificial Intelligence and the people who use it for Information Visualization.

My most recent work is [{{< project-icon "focallens.svg" >}}FocalLens](https://arxiv.org/abs/2604.14456) ([live demo](https://focal-lens.github.io/)), an LLM-powered interface for analyzing whose perspective a story is told through. Before that I built [{{< project-icon "fogsense.png" >}}FOGSense](https://hridoy100.github.io/FOGSense/), which detects freezing of gait in Parkinson's patients from wearable sensors using federated learning, and a [gradient inversion attack](/project/gradient-inversion-attack/) that reconstructs private training data from federated learning updates. My **10+ publications** span ML, HCI and bioinformatics, with **[280+ citations](https://scholar.google.com/citations?user=hk_I6_IAAAAJ&hl=en)**.

I also created [{{< project-icon "typetotex.svg" >}}TypeToTeX](https://hridoy100.github.io/TypeToTeX/), an offline LaTeX editor for Windows, macOS, Linux and Browser Extension with live PDF preview and AI help that runs on your own computer.

Before grad school I spent five years building production software at [{{< project-icon "reve-systems.png" >}}REVE Systems](https://www.revesoft.com/) and [{{< project-icon "marginedge.png" >}}MarginEdge](https://www.marginedge.com/), most recently ML-driven automation tools for restaurant management. I also co-founded Sohopathi, a peer-learning platform.
