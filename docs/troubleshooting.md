# Problems & fixes

[Back to the guide](../README.md)

- [Nothing happens / F10 does nothing](#nothing-happens--f10-does-nothing)
- [*The snow has melted* — the season is off](#the-snow-has-melted--the-season-is-off)
- [I see GTA presents and a GTA tree instead of the Christmas props](#i-see-gta-presents-and-a-gta-tree-instead-of-the-christmas-props)
- [*You do not have permission* on `/ytadmin`](#you-do-not-have-permission-on-ytadmin)
- [Items have no pictures](#items-have-no-pictures)
- [Treats can't be used from the inventory](#treats-cant-be-used-from-the-inventory)
- [*You can't carry that*](#you-cant-carry-that)
- [The weather keeps changing back](#the-weather-keeps-changing-back)
- [There is no snow on the ground](#there-is-no-snow-on-the-ground)
- [The gifts / doors are in the wrong places](#the-gifts--doors-are-in-the-wrong-places)
- [The Long Night starts but no enemies come](#the-long-night-starts-but-no-enemies-come)
- [The boss is a zombie, not my ped](#the-boss-is-a-zombie-not-my-ped)
- [Snowballs are not given](#snowballs-are-not-given)
- [My changes were lost after an update](#my-changes-were-lost-after-an-update)
- [Where to look when something else is wrong](#where-to-look-when-something-else-is-wrong)

---

## Nothing happens / F10 does nothing

- Is the resource started? In the server console type `ensure rklchristmas` and look for red errors.
- The folder must be called exactly **`rklchristmas`** (not `rklchristmas-1.3.0`, `rklchristmas (1)` …).
- F10 can be taken by another script. Try `/christmas`. Players can change the key in GTA settings → Key Bindings →
  FiveM → *Yuletide - Yule Almanac*.

## *The snow has melted* — the season is off

The event only runs in its season (**November 25 – January 6**, by the server's date). To test outside of it:
`/ytadmin` → **Overview** → **Season** → **Force on** (or `/ytseason on`). **By date** goes back to the dates.

## I see GTA presents and a GTA tree instead of the Christmas props

The Christmas props are in `rklchristmas/stream`. New streamed files only reach players after a **full server
restart** (not just `ensure`), and players must reconnect. Also check the `stream` folder was copied with the rest.

The GTA props you see are the *fallbacks* the pack uses when a model cannot load, so the event still works meanwhile.

## *You do not have permission* on `/ytadmin`

Your account must be an admin of your framework (ESX group `owner` / `admin` / `superadmin`, QBCore / Qbox
permission `god` / `admin`), or have the ACE. Add to `server.cfg` and restart:

```cfg
add_ace group.admin yuletide.admin allow
```

…and make sure your account is in `group.admin` (`add_principal identifier.fivem:XXXX group.admin`). Other group names:
`config/config.lua` → `Config.Admin.Groups`.

## Items have no pictures

Copy everything from `rklchristmas/install/images` into your inventory's picture folder
(`ox_inventory/web/images`, `qb-inventory/html/images` …). The pack's own windows show them anyway.

## Treats can't be used from the inventory

The items must be added to your inventory with the lines from `rklchristmas/install/items`:

- **ox_inventory:** each treat line has `server = { export = 'rklchristmas.useItem' }`. Restart ox_inventory after
  editing `data/items.lua`.
- **QBCore:** `useable = true` in `qb-core/shared/items.lua`, then restart the server.
- **ESX:** run `install/items/esx.sql`; the pack registers the usable items itself.

## *You can't carry that*

The player's inventory is full or too heavy. Item weights are in the install files (`weight = 50` …); lower them if
your server uses another scale.

## The weather keeps changing back

Weather scripts (qb-weathersync, Renewed-Weathersync, vSync …) set the weather every few seconds. The pack only
forces a weather when you ask it to (*Weather during the season* in **Season**, and the blizzard inside a Long Night
zone), and it pauses qb-weathersync and Renewed-Weathersync while it does.

Another weather script? Open `rklchristmas/editable/client/hooks.lua` → `ClientHooks.OnWeatherOverride(active)` and
pause / resume your script there. Or leave *Weather during the season* on *none* and set winter weather in your
weather script.

## There is no snow on the ground

- `/ytadmin` → **Overview** → **Snow on the ground** must be on, and the season must be running.
- Some weather scripts turn snow off; set your weather script to a winter weather type, or see above.

## The gifts / doors are in the wrong places

The pack starts with sample spots on the normal GTA map. On a custom map put them where you want them:
`/ytadmin` → **Places** → **Place with the mouse**. See [how to](how-to.md#put-the-gifts-doors-tree--on-my-map).

## The Long Night starts but no enemies come

- The Frostbitten only appear while **a player is inside the zone** (the game needs someone there to find the
  ground).
- The zone needs open ground: not water, not inside a building. Move it: **Places** → **Long Night zone**.
- Players standing near the edge: the foes spawn within the zone's radius, within 90 m of that player.

## The boss is a zombie, not my ped

The model typed in **The Long Night** → *Model* was not found, so the *Fallback model* is used. The server console
says which model is missing. Check the spelling and that the ped resource is started.

## Snowballs are not given

- ox_inventory: the snowball is the item `WEAPON_SNOWBALL` (part of ox_inventory). If your weapons file has no
  snowball, set **Snow Piles** → *Handed out as* → `weapon`.
- A player can only carry *Most a player can carry* (9) at once, and has to wait *Wait between picks*.

## My changes were lost after an update

Everything you change in the panel is in `rklchristmas/data`. Keep that folder when you replace the files with a new
version. See [updating](install.md#updating-to-a-new-version).

## Where to look when something else is wrong

- **Server console** (txAdmin → Live Console): lines starting with `[rklchristmas]`.
- **Your game's F8 console:** red errors mentioning `rklchristmas`.
- Turn on `Config.Debug = true` in `config/config.lua` for more lines.
