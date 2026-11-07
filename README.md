# Reminder&Votes-CtrlAltDefeat (v0.0.67)

Foundry VTT module for Mission Control reminders, MVP voting, and Closing Polls.

## Compatibility
- Minimum: 13
- Verified: 14
- Systems: D&D 5e (`dnd5e`) and Mutants & Masterminds 3e (`mutants-and-masterminds-3e`)

## Release v0.0.67
- MVP roster, manual includes, guest stars, and selected-token fallback accept Mutants & Masterminds heroes (`personnage`) as well as D&D characters.
- Configure Content and Session Sounds read the live text fields on Save and replace the saved flag, so edited reminder text, Discord text, poll labels, and sound paths stay saved.
- Changing Foundry card text and saving refreshes the matching Discord text when that Discord box was not edited separately.
- Closing Poll ledger appends keep journal text the GM just saved in an open editor.

## Usage
1. **Delete** the old `Data/modules/reminder_votes_ctrlaltdefeat` folder completely before installing (clears stale compendium cache from older releases).
2. Install this release, enable the module, and reload the world.
3. Vote listeners auto-register for **every client** (players do **not** need to run a macro).
4. GM: open the **Reminder&Votes Mission Control** pack and run **Open Mission Control**.
5. Optional: **Configure Settings → Module Settings → Reminder&Votes-CtrlAltDefeat** for performance and window options.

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
- Sound uses `playRvSound` fallbacks; chat/UI notifications still fire if audio fails.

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
This release ships **one** pack (`rv-mission-control-0067`) with **one** macro: **Open Mission Control**.

If Foundry still shows two macros after install, delete the old module folder from Foundry `Data/modules` and reinstall — Foundry may preserve stale LevelDB compendium cache data from older pack names.

## Developer mode
Set the Mission Control theme color to RGB(6, 30, 90) / `#061e5a` to reveal Developer Tools and Run Diagnostic.

## Links
- Patreon: https://www.patreon.com/Ctrl_Alt_Defeat
- Discord: https://discord.gg/fBf7xw2bmB

## Release
v0.0.66 — Adds Closing Poll auto-launch after all connected MVP voters submit, adds the 5-star review request card between the referral prompt and social links, keeps the 0.0.66 lightweight/event-driven background behavior, and updates diagnostics/settings for the new poll flow.


## Release v0.0.66
Adds End Session Flow, one-time missing MVP vote tracker, GM whisper reminder buttons, Force Launch Closing Poll, and diagnostic rows for the end-session flow while keeping the lightweight/event-driven background behavior.


## 0.0.66
- MVP Reveal now auto-launches the Closing Poll when enabled.
- 5-star review request is gated behind high Closing Poll scores and no low numeric scores.
- Closing Poll ledger uses append/new color-coded entries so old journal records are not overwritten.

## 0.0.66

- Adds Preserve Chat Position After Voting setting.
- Vote clicks now save and restore the player's chat scroll position so the chat sidebar does not jump to the bottom unless the player was already near the bottom.
- Keeps the 5-star review card gated behind Closing Poll score checks and removes the defensive referral-card inline review fallback.
- Keeps the lightweight event-driven 0.0.60+ performance model.


## 0.0.66

- Suppresses duplicate Missing MVP Vote tracker/whisper actions when Foundry fires both direct and fallback chat click handlers.
- Debounces all Reminder&Votes chat card buttons, including GM utility buttons, to prevent double notifications.
- Keeps MVP and Closing Poll behavior unchanged.
