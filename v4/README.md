# BUNKED V4

V4 adds five feature areas on top of the V3 attendance tracker:

1. Interactive attendance calendar (date editing, present/absent/clear).
2. Six-month attendance heatmap with subject filter.
3. Monthly analytics and semester totals.
4. XP, levels, streaks and achievement badges.
5. Mobile command dock and responsive layouts.

## Run locally

```bash
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000. V4 retains V3's browser-local storage key so existing local data remains available in the same browser. This is not multi-account storage; account isolation, server-side persistence and authentication are planned for V5. Do not treat browser-local data as private from other people using the same browser profile.
