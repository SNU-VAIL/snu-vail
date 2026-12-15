# Content model

Source of truth: `src/content.config.ts`. This page explains each field. A file
that doesn't match fails `npm run check` with the file name and field.

## people — `src/content/people/<slug>.md`

```yaml
---
name:
  en: Sangyoon Kim        # required; used to underline the person in author lists
  ko: 김상윤
role: phd                 # pi | postdoc | phd | integrated | ms | intern | staff | alumni
cohort: ME 21a            # free text under the name
badge: 랩장                # optional small tag
order: 1                  # optional; lower first within the role group (default 100, then A–Z)
email: oiei0806@snu.ac.kr
photo: ../../assets/people/sangyoon-kim.jpg   # optional; initials are shown without it
photo_position: 50% 30%   # optional CSS object-position for the crop
interests: [Closed-Loop Reinforcement Learning, End-to-End Autonomous Driving]
links: { website: …, scholar: …, github: …, linkedin: …, cv: … }
joined: 2026-09           # optional
# PI only
title: Principal Investigator
experience: [{ role: …, org: …, period: … }]
education: [{ degree: …, org: …, year: 2024, advisor: … }]
# alumni only
graduated: 2028-02
now: Research Scientist, …
---
```

To move someone to alumni, change `role: alumni` and add `graduated` and `now`.

## news — `src/content/news/YYYY-MM-<slug>.md`

```markdown
---
date: 2026-11          # or 2026-11-21
kind: award            # award | paper | talk | people | press | lab
highlight: true        # optional; set in a stronger weight
order: 1               # optional; position within the month, smaller first
---

One or two sentences. [Links](https://…) and **bold** work.
```

One event per file. The home page shows the latest three months that have news; older ones sit under "Older News".

## publications — `src/content/publications/<key>.yaml`

```yaml
title: Predictive Safety Filter for Multi-Modal Learned Policies
authors: [Myeonggeun Jun, Eunhyek Joa]     # "Name*" for equal contribution
venue: 65th IEEE Conference on Decision and Control (CDC), Hawaii, USA
venue_short: CDC 2026
year: 2026
type: conference        # conference | journal | preprint | workshop | thesis
status: accepted        # published (default) | accepted | under-review
pre_vail: false         # true = before the lab existed (research page only, not Publications)
authors_text: "S. H. Nair*, H. Lee*, Eunhyek Joa*, et al."   # optional: exact author line on the research page
cite: "IEEE Control Systems Letters 8 (2024): 2187-2192."    # optional: citation tail on the research page
areas: [autonomy-behaviors]
note: "* equal contribution"
links: { paper: …, arxiv: …, code: …, project: …, video: …, doi: … }
```

Key convention: first author's family name + year + first meaningful title word,
e.g. `jun2026predictive`.

## research — `src/content/research/<area>.md`

The area slug is the file name and must be one of `AREAS` in
`src/content.config.ts` (add it there when creating a new area).

```markdown
---
title: Autonomy Behaviors
summary: One line under the title (optional).
order: 1
figures:
  - src: ../../assets/research/diffusion-planner.png
    alt: What the figure shows, for screen readers
    caption: Short caption     # optional
projects:                       # optional: current work, one row each (GIFs left, text right)
  - title: Closed-loop reinforcement learning
    text: One to three sentences. **bold** and [links](https://…) work.
    result: "nuPlan test14: 72.6 → 81.2."   # optional one line: number, award, leaderboard
    people: [sangyoon-kim]                  # person file names, linked to People
    media:                                  # 1–3 GIFs or images; GIFs stay animated
      - src: ../../assets/research/closed-loop-grpo.gif
        alt: What the GIF shows, for screen readers
        caption: Short caption       # optional
    papers: [jun2026predictive]             # optional, listed as "Relevant papers"
papers:                         # "Selected papers", in this order; keys are publication file names
  - group: Applied research     # optional subheading
    keys: [joa2024energy, nair2024predictive]
  - group: Theoretical Works
    keys: [joa2025approximate]
---
```

GIFs go in `src/assets/research/` like any image. The site serves them as
animated WebP (roughly half the size); keep each GIF under 8 MB, about 960 px
wide. The same files can be uploaded to Google Sites as they are.

## conferences — `src/content/conferences/<name>-<year>.yaml`

```yaml
name: ICML
year: 2027
category: Machine Learning   # Robotics & AI | Computer Vision | Machine Learning | Control & Autonomous Systems
location: Rio de Janeiro, Brazil
event_start: 2027-07-31
event_end: 2027-08-06
paper_deadline: 2027-01-22
deadline_tz: AoE
url: https://icml.cc/Conferences/2027
season: Fall/Winter 2027     # only when dates are unknown
```

Entries disappear from the page once the event ends. The weekly
`conference-watch` issue lists what to add next.

## settings — `src/content/settings/site.yaml`

Lab name, tagline, about text (en/ko), the four research fields on the home
page, sponsors, contact and the site URL. See comments in the file.

## pages — `src/content/pages/join.md`

Markdown for the Join page. The first paragraph also appears on the home page.
