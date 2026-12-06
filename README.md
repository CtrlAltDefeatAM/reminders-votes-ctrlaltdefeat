# Reminder&Votes-CtrlAltDefeat (v0.0.68)

Foundry VTT module for Mission Control reminders, MVP voting, and Closing Polls.

## Compatibility
- Minimum: 13
- Verified: 14
- Systems: D&D 5e (`dnd5e`) and Mutants & Masterminds 3e (`mutants-and-masterminds-3e`)

## Release v0.0.68
- **Configure Content Save All** now writes to a **world setting**, so closing poll titles, pre-flight checklist/boarding, character facts, session highlights/survey, and outro actually persist across reloads for every GM.
- Session Sounds also save to a world setting (same fix).
- Session Highlights / Survey (Poll button) is now editable in Configure Content and is included in Save All.
- Legacy user-flag content/sounds are migrated once into world settings on load, then cleared so old and new storage cannot disagree.
- Save All prefers the live form draft so Foundry Dialog teardown cannot wipe edits before they are written.

## Usage
1. **Delete** the old `Data/modules/reminder_votes_ctrlaltdefeat` folder completely before installing (clears stale compendium cache from older releases).
2. Install this release, enable the module, and reload the world.
3. Vote listeners auto-register for **every client** (players do **not** need to run a macro).
4. GM: open the **Reminder&Votes Mission Control** pack and run **Open Mission Control**.
5. Optional: **Configure Settings → Module Settings → Reminder&Votes-CtrlAltDefeat** for performance and window options.
6. Edit reminder text via **Configure Content** → **Save All**. Changes are stored in world settings and reload with the world.

## Performance (0.0.66)
- Idle state is **event-driven**: no timer intervals, no chat/journal/compendium polling, no repeated DOM scans.
- MutationObserver is **off by default** (optional; observes `#chat-log` / `.chat-log` only).
- Countdown interval runs **only while a timer is active**; cadence is configurable (1s / 2s / 5s).
- External GIFs and sounds load only when needed (no preload loops).
- Player startup chat card is **off by default** to reduce chat noise.

## Mission Control window
- Opens as a movable Foundry pop-out/dialog (never auto-opens on world load).
- Can remember position/size in localStorage when enabled (no world flags / no network).
- Duplicate window prevention keeps a single Mission Control open.

## Session timer
- Interval checker drives Break Time (exact 50%), pacing checks, and 15 Minute Warning.
- Short sessions (≤15m) use a 90% fallback for the 15 Minute Warning so it can still be tested.
- Bottom-left countdown overlay is **draggable**; position is saved per-client in localStorage.
- Use **Reset Position** on the overlay or **Show Countdown** in Mission Control.
- Sound uses `playRvSound` fallbacks; chat/UI notifications still work if audio fails.

## Discord copy
- Discord copy options paste the **full** Foundry card content as Discord markdown (not a short summary).
- If Discord text is blank or still an old short summary, Reminder&Votes auto-generates from Foundry HTML.
- Configure Content includes **Regenerate Discord From Foundry HTML** per section.

## MVP poll
- Roster uses **connected active users** only (currently signed in), not offline campaign players.
- Offline campaign players can still be listed in Configure Content for manual includes.
- Vote buttons use a responsive grid so character and player names fit and wrap inside each box.

## Closing Poll Ledger
- **Reveal Closing** (and **Log Closing Poll**) writes a GM-only journal page to **📋 Closing Poll Ledger**.

## Compendium
This release ships **one** pack (`rv-mission-control-0068`) with **one** macro: **Open Mission Control**.

If Foundry still shows two macros after install, delete the old module folder from Foundry `Data/modules` and reinstall — Foundry may preserve stale LevelDB compendium cache data from older pack names.

## Developer mode
Set the Mission Control theme color to RGB(6, 30, 90) / `#061e5a` to reveal Developer Tools and Run Diagnostic.

## Links
- Patreon: https://www.patreon.com/Ctrl_Alt_Defeat
- Discord: https://discord.gg/fBf7xw2bmB

## Prior releases
- **0.0.67** — Mutants & Masterminds heroes in MVP roster; Configure Content / Session Sounds replace saved flags on Save.
- **0.0.66** — Closing Poll auto-launch, End Session Flow, review request gating, lightweight/event-driven background behavior.
