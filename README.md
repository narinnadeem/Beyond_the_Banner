# Beyond the Banner: Evaluating the Impact of Cookie Consent Interfaces on User Privacy Perceptions and Actual Web Tracking

**Authors:** Narin Nadeem (29167) & Ayesha Salahuddin (29157)  
**Institution:** Department of Computer Science, Institute of Business Administration (IBA), Karachi  
**Live Study Deployment:** [https://beyond-the-banner-yc6u.onrender.com](https://beyond-the-banner-yc6u.onrender.com)  
**Repository:** [https://github.com/narinnadeem/Beyond_the_Banner](https://github.com/narinnadeem/Beyond_the_Banner)

---

## Overview

**Beyond the Banner** is a controlled Human-Computer Interaction (HCI) web experiment investigating the disconnect between **surface privacy interface cues** (cookie consent banners) and **actual background web telemetry** (behavioral analytics, browser fingerprinting, and tracking pixels).

In contemporary web interfaces, cookie banners serve as the primary mechanism for communicating data collection. This platform tests whether users infer tracking based on the visual presence of a consent banner rather than actual background tracking behavior—and whether consent dialogs foster an illusion of transparency and control even when clicking **"Reject"** fails to halt tracking scripts.

---

## Experimental Design

The study uses a **$2 \times 2$ within-subjects factorial design** across four simulated local business review websites, counterbalanced via a **$4 \times 4$ Latin square** (`ABDC`, `BCAD`, `CDBA`, `DACB`) with active load-balancing in the backend (`server.js`):

| Condition Code | Cookie Banner UI | Background Tracking Telemetry | Experimental Role |
| :--- | :--- | :--- | :--- |
| **`B0T0`** | Absent | Disabled | Baseline control (no prompt, no data collection) |
| **`B0T1`** | Absent | Enabled (3 trackers) | Covert background tracking without UI notice |
| **`B1T0`** | Present (`Accept` / `Reject`) | Disabled | Visible consent notice with zero data collection |
| **`B1T1`** | Present (`Accept` / `Reject`) | Enabled (3 trackers) | Visible consent notice; tracking persists even if rejected |

### Simulated Tracking Telemetry (`/c/*`)
On tracking-enabled pages (`B0T1` and `B1T1`), three telemetry vectors execute and log delivery status to the study database:
1. **Behavioral Analytics (`/c/a.js`):** Measures page dwell time, maximum scroll depth, clicks, pointer movements, and viewport dimensions.
2. **Browser & Device Fingerprinting (`/c/d.js`):** Captures screen resolution, pixel ratio, timezone, language, WebGL GPU renderer, CPU core count, device memory, reported fonts, Canvas hash, and AudioContext hash.
3. **Invisible Tracking Pixel (`/c/px.gif`):** Logs User-Agent headers, Accept-Language, and truncated IPv4 `/24` or IPv6 `/48` prefixes.

*Note: All telemetry is captured exclusively by the study's own server for immediate post-study educational debriefing and is never shared with third parties. Participants can delete their captured device telemetry with one click on the debriefing screen.*

---

## Measures & Instruments (`short-v2` Protocol)

- **Primary Behavioral Judgment:** Binary perception of data recording (`Yes` / `No`) + 4-point confidence scale per website (used to compute Signal Detection Theory sensitivity $d'$ and decision criterion $c$).
- **Per-Website HCI Constructs (1–7 Likert Scales):** Perceived Trust, Perceived Transparency (visibility of system status), and Perceived Control.
- **Cognitive Workload:** Adapted 3-item raw NASA-TLX (`raw TLX-3`: mental demand, effort, frustration; 0–100).
- **Privacy Attitudes & Knowledge:** Adapted 3-item IUIPC (`IUIPC-3`: one item each for control, awareness, and collection; 1–7) and a 4-item web-tracking knowledge check (`0–4`).
- **Pre-Reveal & Post-Reveal Self-Reports:** Decision cue checklist, browser protection assumptions, post-reveal surprise (`1–5`), privacy concern (`1–5`), and behavioral opt-out actions.

---

## Repository Structure

```text
beyond-the-banner/
├── server.js                  # Express server, Latin-square routing, telemetry & admin endpoints
├── lib/
│   ├── design.js              # 2x2 factorial conditions, Latin-square orders, and website stimuli
│   ├── scales.js              # Survey scales (SITE_RATINGS, TLX, IUIPC-3, KNOWLEDGE, CUES)
│   ├── analysis.js            # Signal Detection Theory (d'/c), CSV builders, and reveal logic
│   └── store.js               # PostgreSQL (Neon) & local JSON fallback persistence layer
├── views/
│   ├── consent.html           # Onboarding, background questions, and informed consent
│   ├── site.html              # Simulated business review website template
│   ├── banner.html            # Cookie consent banner overlay (Accept / Reject)
│   ├── questions.html         # Per-website evaluation wizard
│   ├── final.html             # Post-task cues, raw TLX-3, knowledge quiz, and IUIPC-3
│   ├── reveal.html            # Personalized debriefing reveal & device data deletion
│   └── results.html           # Password-protected researcher dashboard
├── public/
│   ├── css/                   # Study and wizard UI stylesheets
│   ├── js/ui.js               # Client-side multi-step wizard helper
│   └── c/                     # Client-side telemetry scripts (a.js, d.js)
├── analysis/
│   └── analyze.py             # Statistical analysis script (GEE logit, SDT, Wilcoxon, Fisher's exact)
└── package.json               # Node.js dependencies
