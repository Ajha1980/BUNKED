## v4.0.0\n- Added an interactive daily attendance calendar, six-month subject-filterable heatmap, semester analytics, XP progression, achievements and a mobile command dock.\n- Fixed local-date handling in attendance logs and heatmap/analytics grouping to avoid UTC date shifts.\n- Cleaned literal escaped newline artifacts in the V4 page markup and updated visible version labels.\n- Clarified that V4 remains local-development code until a separate deployment is verified; production link remains V3.\n\n# Changelog

## v3.1.1
- Redesigned the attendance calendar as a premium sand-and-charcoal dashboard panel.
- Added live monthly present, absent and recorded-day summary counters.
- Added rounded status tiles, subtle depth, hover states, a clearer today marker and responsive mobile sizing.
- Removed the old inline calendar overrides and versioned the refreshed CSS and JavaScript assets.
- Renumbered the calendar and recent-history sections to match their page order.

## v3.1.0
- Added a custom sand-to-charcoal BUNKED brand mark with an orbit stroke and star detail.
- Replaced the plain text-only navigation logo with a responsive branded lockup.
- Added matching SVG browser favicon and Apple touch icon.
- Added Open Graph title, description and image metadata.
- Updated the Flask health endpoint version to 3.1.0.

## v3.0.9
- Calendar dates can be tapped or keyboard-selected to mark present/absent or clear a calendar-managed record.
- Calendar changes update attendance totals, recent history and bunk budget.
- Versioned static asset filenames prevent stale JavaScript and CSS from masking the interactive calendar update.

# Changelog

## v3.0.9
- Calendar dates are now keyboard- and touch-accessible.
- Tap a date to mark it present, absent, or clear a calendar-managed record.
- Calendar edits update the selected subject's totals, recent history and bunk budget immediately.

# Changelog

## v3.0.8
- Added critical inline calendar layout styles to prevent stale stylesheet delivery from breaking the calendar grid.
- Kept seven-column date layout, styled month controls, present/absent states and mobile sizing self-contained in the page.

## v3.0.7
- Force calendar toolbar and seven-column grid layout against inherited layout rules.
- Bump static asset cache keys to ensure clients receive the fixed stylesheet and script.

## v3.0.6
- Fixed the attendance calendar's missing seven-column layout and date tiles.
- Reworked month navigation buttons and centered month/year heading.
- Added visible present/absent/no-record date states, today outline and responsive spacing.
- Improved light-theme calendar contrast.
- Bumped static asset versions to avoid stale cached CSS and JavaScript.

## v3.0.5
- Integrated the user-supplied AULA F75 MAX / Leobog Reaper mechanical keyboard recordings.
- Added dedicated original samples for Space, digits 1–8, Backspace, Enter and both Shift keys.
- Preserved the supplied Mechvibes mappings for letters, punctuation and modifiers.
- Added mobile virtual-keyboard character-to-sample mapping.
- Added a six-key TEST KEYBOARD sequence and preloaded the keyboard sprite for smoother first use.
- Kept the mouse pack, Sound Deck mute and independent sound-channel volume controls.

## v3.0.4
- Replaced the synthesized mouse-click imitation with the user-supplied ASMR MOUSE recording.
- Mapped the uploaded pack's MouseLeft, MouseRight and side-button sample ranges to interface mouse actions.
- Kept Sound Deck master mute, click toggle and 0–100 output gain connected to the recorded click samples.
- Updated TEST CLICK to preview left and right click samples.
- Preloads the mouse pack so normal interactions use the recording after it is decoded.
- Retained the mechanical typing sound as a separate synthesized keycap sound.

## v3.0.3
- Added a touch-first responsive layout for phones and tablets without removing desktop features.
- Made subject tabs horizontally swipeable instead of hiding subjects on narrow screens.
- Kept the complete dashboard, bunk budget, forecast, formula, history and all attendance actions available in a vertical mobile layout.
- Added touch-friendly hit areas, safe-area padding, mobile dialog sizing, and a viewport-fitted Sound Deck panel.
- Added mobile virtual-keyboard input sound handling and removed duplicate global click/typing sound listeners to prevent doubled audio.
- Added landscape phone and narrow-width refinements.

## v3.0.2
- Increased the mouse-click sound to a more pronounced tactile switch snap.
- Increased the mechanical keyboard sound with a fuller low thock, sharper key transient and short noise edge.
- Added a compact custom Sound Deck in the navigation bar.
- Added master mute, independent Mouse Click and Keyboard channels, adjustable 0–100 output gain and test buttons.
- Added animated audio level bars and persisted all sound preferences in browser local storage.
- Kept the controller styled for both dark and light themes.

## v3.0.1
- Added quiet synthesized tactile click sounds for buttons and interactive controls.
- Added a soft mechanical-keyboard sound for text entry, with key-repeat throttling.
- Added a sound on/off control and persisted the preference per browser.
- Added subtle control, tab, card, paper-cut, and formula-label hover/active states.
- Added visible keyboard focus styles and touch-device/reduced-motion fallbacks.

## v3.0.0
- Fixed class logging so Present and Missed each update counts exactly once and create one corresponding history entry.
- Moved subject data and class history to browser local storage, eliminating serverless SQLite instance mismatch and "Subject not found" errors.
- Made manual count edits update calculations without fabricating a class-log event.
- Rebuilt Add Subject dialog submission and explicit Cancel behavior.
- Made the entire interface react to dark/light mode, including paper-cut notes, NO GUESSWORK, KEEP IT REAL, outcome panel, forecast, formula, history, dialog, and footer.
- Kept the calculator, bunk budget, meter, status and future-absence forecast reactive to the selected subject.

## v2.1.1
- Fixed the desktop hero layout selector so the paper-cut artwork sits on the right of the hero copy.

## v2.1.0
- Restored the supplied dashboard design and repaired the subject creation handler.

## v2.0.0
- Full-stack attendance control room with Flask, SQLite and multi-subject tracking.

## v1.0.0
- Initial standalone calculator.
