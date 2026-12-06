# Reminder&Votes-CtrlAltDefeat (v0.0.69)

Foundry VTT module for Mission Control reminders, MVP voting, and Closing Polls.

## Compatibility
- Minimum: 13
- Verified: 14
- Systems: D&D 5e (`dnd5e`) and Mutants & Masterminds 3e (`mutants-and-masterminds-3e`)

## Install (The Forge / Foundry)
Use this manifest URL:

`https://github.com/CtrlAltDefeatAM/reminders-votes-ctrlaltdefeat/releases/latest/download/module.json`

Or install from the release page: https://github.com/CtrlAltDefeatAM/reminders-votes-ctrlaltdefeat/releases/tag/0.0.69

1. Delete any old `Data/modules/reminder_votes_ctrlaltdefeat` folder first if updating fails.
2. Install, enable the module, reload the world.
3. GM: open the **Reminder&Votes Mission Control** pack and run **Open Mission Control**.

## Release v0.0.69
- Public GitHub release packaging fixed for The Forge downloads (flat zip layout matching working CtrlAltDefeat modules).
- Includes the 0.0.68 persistence fix: Configure Content / Session Sounds save to world settings.

## Release v0.0.68
- **Configure Content Save All** writes to a **world setting**, so closing poll titles, pre-flight checklist/boarding, character facts, session highlights/survey, and outro persist across reloads.
- Session Sounds also save to a world setting.
- Session Highlights / Survey (Poll button) is editable in Configure Content.
- Legacy user-flag content migrates once into world settings on load.

## Usage
1. Vote listeners auto-register for **every client** (players do **not** need to run a macro).
2. Optional: **Configure Settings → Module Settings → Reminder&Votes-CtrlAltDefeat**.
3. Edit reminder text via **Configure Content** → **Save All**.

## Links
- Patreon: https://www.patreon.com/Ctrl_Alt_Defeat
- Discord: https://discord.gg/fBf7xw2bmB
- Repo: https://github.com/CtrlAltDefeatAM/reminders-votes-ctrlaltdefeat
