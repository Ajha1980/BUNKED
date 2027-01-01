# BUNKED. — Skip Smart. Stay Safe.

A multi-version attendance tracker and bunk-budget calculator that helps students monitor attendance, track classes, and plan their bunk allowance.

**Current live website — V4:** [Open BUNKED V4](https://bunked-v4-preview-arp21.vercel.app)  
**V4 source:** [Browse V4](v4/)

## Table of Contents

- [Project Overview](#project-overview)
- [Project Versions](#project-versions)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Storage](#storage)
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
| [`v3/`](v3/) | V3.1.0 | Responsive dashboard with attendance history, forecasts, themes, Sound Deck, and custom sound packs |
| [`v4/`](v4/) | V4.0.0 | Daily attendance calendar, extra classes and lab slots, weekly/monthly analytics, attendance history, and Sound Deck |

V4 is the current live version. V1–V3 remain available as earlier versions.

## V4 — Current live release

**[Launch BUNKED V4](https://bunked-v4-preview-arp21.vercel.app)**

V4 includes:

- Interactive daily attendance calendar with rounded date tiles.
- Per-class attendance status: attended, missed, or class not held.
- Separate extra-class and lab attendance slots.
- Daily class-count control.
- Attendance analytics with six-month, this-month (week-by-week), and weekly views.
- Recent class history and attendance totals.
- Browser-local data storage and backup import/export.
- Responsive layout and the BUNKED visual theme.

## Project Structure

```text
BUNKED/
├── v1/
├── v2/
├── v3/
└── v4/
    ├── app.py
    ├── templates/
    └── static/
```

## Getting Started

### V4 — Current version

```bash
cd v4
python -m pip install -r requirements.txt
python app.py
```

Open the local development address printed by Flask (normally `http://127.0.0.1:5000`).

**Live deployment:** [Open BUNKED V4](https://bunked-v4-preview-arp21.vercel.app)

## Storage and backups

V4 stores attendance records in the current browser's local storage. Data does not automatically synchronize between different devices or browsers. Use the in-app backup export/import controls when moving your records.

## Sound Packs

The project includes the keyboard and mouse sound assets used by BUNKED. Sound availability depends on the assets included in the selected version.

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
