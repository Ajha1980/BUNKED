# BUNKED. — Skip Smart. Stay Safe.

A multi-version attendance tracker and bunk-budget calculator that helps students monitor attendance, track classes, and plan their bunk allowance.

**Current live website:** [Open BUNKED V3](https://bunked-arp21.vercel.app)  \n**V4 source:** [Browse V4](v4/)

## Table of Contents

- [Project Overview](#project-overview)
- [Project Versions](#project-versions)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [V3 Storage](#v3-storage)
- [Sound Packs](#sound-packs)
- [Contributing](#contributing)
- [Changelog](#changelog)

## Project Overview

BUNKED is an attendance tracking application designed to help students understand their attendance percentages and manage their available bunk allowance.

The project has evolved through four versions, with each version introducing improvements in functionality and user experience.

## Project Versions

| Folder | Version | Description |
|---|---|---|
| [`v1/`](v1/) | V1.0.0 | Original standalone HTML calculator |
| [`v2/`](v2/) | V2.1.1 | Flask + SQLite multi-subject dashboard |
| [`v3/`](v3/) | V3.1.0 | Responsive dashboard with attendance history, forecasts, themes, Sound Deck, and custom sound packs |\n| [`v4/`](v4/) | V4.0.0 | Interactive attendance calendar, six-month heatmap, semester analytics, XP and achievements, mobile command dock |

Each version is maintained in its own folder. V1–V3 remain available as historical versions; V4 is the current development focus.

## V4 development status\n\nV4 is available in the [`v4/`](v4/) directory and can be run locally. Its data is stored in the current browser's local storage; it does not provide accounts, cross-device sync, or server-side persistence. The production website linked above remains V3 until a V4 deployment is configured and verified.\n\n### V4 features\n\n- Interactive daily attendance calendar with per-class statuses.\n- Six-month attendance heatmap with subject filtering.\n- Monthly attendance analytics and semester totals.\n- XP, levels, streaks and achievement badges.\n- Responsive mobile navigation and the existing Sound Deck interface.\n\n## Previous release — V3.1.1

- Refreshed the attendance calendar with monthly summary counters and responsive status tiles.
- Improved calendar navigation, visual states, and mobile sizing.
- Versioned the updated CSS and JavaScript assets to avoid stale cached files.
\n## Features

- **Attendance Tracking:** Monitor attendance across multiple subjects.
- **Bunk Budget Calculator:** Understand how many classes can be missed while maintaining the required attendance percentage.
- **Attendance History:** Keep track of recorded classes.
- **Attendance Forecasts:** Explore potential attendance outcomes.
- **Responsive Interface:** Access the dashboard on desktop and mobile devices.
- **Themes:** Customize the dashboard's appearance.
- **Sound Deck:** Personalize the experience with available sound packs.

## Project Structure

```text
BUNKED/
├── v1/
│   └── index.html
├── v2/
│   ├── app.py
│   └── requirements.txt
├── v3/
│   ├── app.py
│   └── requirements.txt
└── CHANGELOG.md
```

*Note: This is a simplified overview of the repository structure.*

## Getting Started

### V1 — Standalone Calculator

Open `v1/index.html` directly in your web browser.

### V2 — Flask + SQLite Dashboard

```bash
cd v2
python -m pip install -r requirements.txt
python app.py
```

### V3 — Current Production Version

```bash
cd v3
python -m pip install -r requirements.txt
python app.py
```

Open the local development address printed by Flask (normally `http://127.0.0.1:5000`).

**Live Deployment:** [Open BUNKED V3](https://bunked-arp21.vercel.app)

Vercel production deploys from the `v3/` folder.

## V4 — Run locally\n\n```bash\ncd v4\npython -m pip install -r requirements.txt\npython app.py\n```\n\nOpen `http://127.0.0.1:5000`. V4 currently uses browser-local storage and is not multi-account storage.\n\n## V3 Storage

V3 saves subjects and the class log in the browser's local storage, within the current browser profile.

Data does not automatically synchronize across different devices or browsers.

## Sound Packs

V3 includes the following user-supplied sound packs:

- **ASMR MOUSE:** By Angel Lozano.
- **AULA F75 / Leobog Reaper Keyboard:** By samuel quiceno.

Sound settings can be accessed through the Sound Deck.

## Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork the repository.
2. Create a new branch for your changes.
3. Make your changes and test them.
4. Commit your changes with a descriptive commit message.
5. Open a Pull Request describing your contribution.

Please keep contributions consistent with the existing project structure and conventions.

## Changelog

For version history and release notes, see [`CHANGELOG.md`](CHANGELOG.md).
