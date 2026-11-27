# For developers

[Back to the guide](../README.md)

You don't need any of this to run the event. It is for people who want to plug it into other scripts.

- [Files](#files)
- [Config vs. admin panel](#config-vs-admin-panel)
- [Server exports](#server-exports)
- [Client exports](#client-exports)
- [Hooks (editable files)](#hooks-editable-files)
- [Framework, inventory, interaction](#framework-inventory-interaction)
- [Translations](#translations)
- [Saved data](#saved-data)
- [Performance](#performance)

---

## Files

```
rklchristmas/
├─ fxmanifest.lua
├─ config/          defaults of everything (one file per activity)
├─ locales/         en.lua, tl.lua
├─ bridge/          framework + inventory + target (edit for a custom framework)
├─ editable/        hooks you can change
├─ shared/          settings list of the admin panel, helpers
├─ client/          the game side (modules/ = one file per activity)
├─ server/          the server side (modules/ = one file per activity)
├─ html/            the UI (index.html, style.css, app.js, admin.js, item pictures)
├─ stream/          the 8 Christmas props (rkl_yule_*), their texture dictionary and archetypes
├─ install/         item lines for ox_inventory / qb-core / ESX, and the item pictures
└─ data/            what admins change in game (settings.json, locations.json)
```

## Config vs. admin panel

The files in `config/` are the **defaults**. Every value listed in `shared/settings.lua` can be changed in the admin
panel; the server checks it, saves the differences in `data/settings.json`, puts them into `Config` on the server and
shares them with every client (`GlobalState.ytSettings`), which put them into their own `Config`.

Places (gifts, doors, kitchens, snow piles, bushes, the tree, zones, decorations) start from the config lists and are
owned by the in-game editor from then on (`data/locations.json`, shared as `GlobalState.ytLoc`).

Adding a setting to the panel = one line in `shared/settings.lua`, as long as the code reads `Config…` when it
needs the value (not once at start).

## Server exports

```lua
exports.rklchristmas:AddCheer(source, amount, reason)   -- returns the new total (negative amount takes away)
exports.rklchristmas:GetCheer(source)                    -- number
exports.rklchristmas:GetStats(source)                    -- { gifts, hexed, carols, sour, bakes, gathered, ornaments, doors, foes, bosses }
exports.rklchristmas:ApplyMischief(source, name)         -- name optional (random); returns the mischief or nil
exports.rklchristmas:StartNight(zoneIndex)               -- zone optional; returns ok, message
exports.rklchristmas:StopNight()                         -- returns ok, message
exports.rklchristmas:GetNightState()                     -- { status = 'idle'|'announce'|'active'|'boss'|'ended', ... }
exports.rklchristmas:GetTreeTotal()                      -- total ornaments, stage
```

`useItem` is the ox_inventory item export (`server = { export = 'rklchristmas.useItem' }`).

Mischief names: `frozen`, `whiteout`, `black_ice`, `stalker`, `red_nose`, `snowbound`, `eggnog`, `carol_fever`.

## Client exports

```lua
exports.rklchristmas:OpenAlmanac()        -- the player menu
exports.rklchristmas:OpenAdmin()          -- the admin panel (the server checks the player)
exports.rklchristmas:GetActiveMischief()  -- list of mischief names on the local player
```

## Hooks (editable files)

`editable/server/hooks.lua`

| Hook | When |
|---|---|
| `Hooks.Webhook = ''` | A Discord webhook URL for logs |
| `Hooks.Log(src, action, details)` | Every rewarded action and admin change |
| `Hooks.CanParticipate(src)` | Return `false` to keep a player out (jail, admin duty …) |
| `Hooks.OnCheerChanged(src, identifier, total, delta, reason)` | Cheer changed |
| `Hooks.OnBossDefeated(participants)` | The Frost Beast was driven off |
| `Hooks.OnTreeStage(stage, total)` | The Great Yule Tree reached a stage |
| `Hooks.StandaloneAddMoney(src, account, amount)` | No framework: give money yourself, return `true` |

`editable/client/hooks.lua`

| Hook | When |
|---|---|
| `ClientHooks.CanInteract()` | Return `false` to block the E prompts (cuffed, on the phone …) |
| `ClientHooks.OnMischiefStart(name)` / `OnMischiefEnd(name)` | A mischief starts / ends |
| `ClientHooks.OnWeatherOverride(active)` | The pack takes over / lets go of the weather: pause your weather sync here |
| `ClientHooks.Notify(data)` | Send the pack's messages to your own notify script |

## Framework, inventory, interaction

`config/config.lua`:

```lua
Config.Framework   = 'auto'    -- 'auto' | 'qbx' | 'qb' | 'esx' | 'standalone'
Config.Inventory   = 'auto'    -- 'auto' | 'ox_inventory' | 'qb-inventory' | 'esx' | 'internal'
Config.Interaction = 'prompt'  -- 'prompt' (own Press E box) | 'ox_target' | 'qb-target' | 'auto'
```

A custom framework: everything the pack needs from it goes through `bridge/server.lua` and `bridge/client.lua`.

## Translations

1. Copy `locales/en.lua` to `locales/xx.lua`, change `Locales['en']` to `Locales['xx']`, translate the texts
   (keep every `%s` / `%d`).
2. Add `'locales/xx.lua',` to `shared_scripts` in `fxmanifest.lua`.
3. Add `'xx'` to the *Language* choice in `shared/settings.lua` (the line with `S('Locale', 'Language', ...)`) and pick it
   in the admin panel, or set `Config.Locale = 'xx'`.

Item names and descriptions are in `config/items.lua`.

## Saved data

| Where | What |
|---|---|
| Server KVP (`yt:<season id>:p:<identifier>`) | Each player's Cheer, stats, milestones, advent doors, tree gifts, satchel |
| Server KVP (`yt:<season id>:tree`) | Ornaments on the Great Yule Tree |
| `data/settings.json` | Settings changed in the admin panel |
| `data/locations.json` | Places and decorations placed in game |

Identifier: the character id on ESX / QBCore / Qbox, the license on standalone. Change `Config.Season.Id` to start a
new season with empty progress.

## Performance

- Props are local objects, spawned only near each player (render distances are settings).
- Boss-event updates (HUD, Frost Nova, banners) go only to players near the zone; the announcement goes to everyone.
- Rewards and checks are server side; every action has a minimum time and a distance check, so injected events
  can't farm rewards.
- No database queries: KVP, saved every 30 s and when a player leaves.
