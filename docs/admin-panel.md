# The admin panel (`/ytadmin`)

[Back to the guide](../README.md) · [How do I …?](how-to.md) · [Every setting](settings.md)

One window controls the whole event. Everything you change:

- is **saved at once** (in `rklchristmas/data`),
- reaches **every player at once**,
- **stays** after a restart.

No files to edit, no restart. Every setting has a **Reset** button that brings back the pack's starting value.

- [Who can open it](#who-can-open-it)
- [Overview](#overview)
- [Places](#places)
- [Placing with the mouse](#placing-with-the-mouse)
- [Decorations](#decorations)
- [The settings pages](#the-settings-pages)
- [Editing a list (loot, rewards, milestones …)](#editing-a-list)
- [Resetting](#resetting)
- [Where it is saved](#where-it-is-saved)
- [Chat commands](#chat-commands)

---

## Who can open it

Admins of your framework (ESX `owner` / `admin` / `superadmin`, QBCore and Qbox `god` / `admin`), or anyone with the
ACE `yuletide.admin`. See [install → admins](install.md#4-admins).

Players who are not admins get *You do not have permission.* Everything the panel does is checked again by the server,
so it cannot be faked.

## Overview

<img src="img/admin_overview.webp" alt="Overview" width="900">

The live switches of the event:

| Card | What you can do |
|---|---|
| **Season** | **By date** (the event follows its start and end dates) · **Force on** · **Force off**. The chip at the top right shows if the season is running. |
| **Snow on the ground** | Snow on every road and roof for every player, on or off. |
| **The Long Night** | Start the boss event now (in a zone you pick, or a random one), or stop it. |
| **Gift Hunt** | Deal every gift again (new places, new frost-hexed ones). |
| **Great Yule Tree** | Add ornaments (for an event, to reward the server …) or empty the tree. |
| **Advent Calendar** | *Pretend it is this day*: test the calendar on any day. **Real date** goes back. Only the calendar changes, not the server's clock. |
| **Give or take Cheer** | Pick an online player, type an amount (a minus number takes Cheer away), **Apply**. |

> Buttons that throw something away (**Empty**, **Reset**, **Remove all**) ask once: click a second time within
> 3 seconds to do it.

## Places

<img src="img/admin_places.webp" alt="Places" width="900">

Every kind of spot of the event is a line here:

| Place | What stands there |
|---|---|
| **Gift spot** | A spot where a gift can appear (the pack picks some of them at random) |
| **Carol door** | A door players can sing at |
| **Yule Kitchen** | A kitchen (wassail cart + cook) |
| **Snow pile** | A snow pile for snowballs |
| **Frostberry Bush · Winter Mint · Silverpine** | The three ingredient bushes |
| **Great Yule Tree** | The one big tree (there is only one: placing it moves it) |
| **Long Night zone** | A place where the boss event can happen, with a size (radius) and a name |

For each line:

| Button | What it does |
|---|---|
| **Place with the mouse** | The window closes and you place with the mouse ([below](#placing-with-the-mouse)). |
| **Add where I stand** | Adds a spot at your feet, facing the way you face. |
| **Remove nearest** | Removes the spot of that kind closest to you. |
| **List** | Shows every spot with its distance from you: **Go** teleports you there, **×** removes it. |
| **Reset** | Throws away your spots of that kind and goes back to the pack's sample spots. |

The text next to the name says *from the config file* (still the pack's sample spots) or *placed in game*.

**Show every spot in the world** (top right) draws a coloured marker with a name and number on every spot, so you
can walk around and see them all.

> **Carol doors:** with **Add where I stand**, stand on the doorstep with **your back to the door**. With the mouse,
> turn the arrow so it **points away from the door**, to the street. The singer then faces the door and the villager
> steps out facing the street.
>
> **Long Night zones:** type the radius (20–300 m) and a name *before* clicking **Place with the mouse**.

## Placing with the mouse

<img src="img/placer.webp" alt="The keys while placing" width="700">

The panel closes, you see a see-through copy of the thing where you look, and this bar at the bottom:

| Key | What it does |
|---|---|
| **Left mouse** (or **E**) | Place it here. You can keep placing more. |
| **Mouse wheel** | Turn it (hold **Shift** for small steps). ← / → turn it slowly. |
| **Page Up / Page Down** | Raise / lower it (decorations: hang a lantern, put a wreath on a wall). |
| **Delete** | Remove the spot of that kind nearest to where you aim (it turns red first). |
| **Backspace** or **right mouse** | Done: the panel opens again. |

Aim at the ground (or a wall, a roof …): the copy sticks to what you look at, up to 80 m away.

## Decorations

<img src="img/admin_decor.webp" alt="Decorations" width="900">

Dress the map for Christmas. Click a model, place it with the mouse. Decorations **only stand while the season runs**:
after January 6 they disappear by themselves and come back next season.

- The list has the **8 Christmas props of the pack** (tree, wreath, candy cane lamp, frost brazier, gift piles,
  snow pile, wassail cart) and some GTA winter props. Use the search box or the category buttons.
- **Any other prop** works too: type its model name in the second box (for example a prop of another pack you have)
  and click **Place it**.
- **Placed** at the bottom lists every decoration with **Go** and **×**; **Remove all** clears the map.
- *Seen from* is how far away players see them (lower = lighter for big servers).

## The settings pages

The pages under **Rules** hold every setting of the event — 223 of them. The full list with every starting value is in
**[Every setting](settings.md)**.

<img src="img/admin_gifts.webp" alt="A settings page" width="900">

| Control | How it works |
|---|---|
| **Switch** | Click it. Saved at once. |
| **Number** with − / + | Type a number (then press Enter or click elsewhere) or use − / +. A number that is too high or too low is set to the nearest allowed value. |
| **Slider** (chances) | Drag it; the % is shown next to it. |
| **Choice** buttons | Click one. |
| **Text** (model names, names) | Type, then click elsewhere. |

A setting you changed gets a **gold diamond** and its **Reset** arrow; the page gets a red dot in the menu.
Saving flashes the box green; a value that cannot be used flashes red and the message says why.

| Page | What you control |
|---|---|
| **Season** | Start / end dates, always on, the winter look (snow, footprints, a forced weather), the language, the name of the score, death clears mischief, the milestones. |
| **Gift Hunt** | On / off, how many gifts, respawn time, frost-hexed chance, Cheer, models, map blips, the loot of a gift and of a hexed gift. |
| **Caroling** | On / off, knock time, cooldowns, daily limit, item needed, the mini-game (speed, timing, notes needed), Cheer, the gifts. |
| **Mischief** | Every mischief: in the pool or not, how often it is picked, how long it lasts, and its own numbers. |
| **Yule Kitchen** | On / off, cook time, Cheer, the stirring mini-game, every recipe's ingredients and amount. |
| **Gathering** | Every bush: gather time, respawn, how many it gives, night only, models. |
| **Treats** | What every treat does (heal, how long, how fast …) and what a Mystery Gift can hold. |
| **Snow Piles** | On / off, snowballs per pick, how many a player can carry, cooldown. |
| **Yule Tree** | On / off, ornaments per hang, Cheer, model, lights, the stages and their gifts. |
| **Advent** | On / off, first day, number of doors, catch-up, Cheer, the gift of every day. |
| **The Long Night** | On / off, the start times, the zone look, the Frostbitten, the waves, the boss (name, model, weapon, health, attacks), the rewards. |

<img src="img/admin_night.webp" alt="The Long Night page" width="900">

*The Long Night page: start times, the zone, the Frostbitten and the boss.*

## Editing a list

Loot, rewards, milestones, tree stages, advent gifts, recipes, start times and waves are lists:

<img src="img/admin_loot.webp" alt="A loot list" width="900">

1. Change a row: pick an item (or **Cash** / **Bank**), type the numbers.
2. **+ Add a row** adds one; **×** removes one.
3. A list saves only when you click **Save** (it says *Not saved* until then). **Undo** throws your changes away.

| Column | Meaning |
|---|---|
| **Gives** | An item of the pack, **Cash**, **Bank**, or **Other item…** — then type the name of any item of your server. |
| **Chance %** | *Loot of every gift*-type lists: every row is rolled on its own. 100 = always. |
| **Weight** | *Gift for a good carol*-type lists: **one** row is picked; a row with weight 20 comes twice as often as one with 10. |
| **Min / Max** | How many (or how much money): a random number between the two. |

Milestones and tree stages have a list of rewards **inside** each row:

<img src="img/admin_milestones.webp" alt="Milestones" width="900">

The advent page has one gift list per day; a day with an empty list gives *Gift of a day that has none*:

<img src="img/admin_advent.webp" alt="Advent gifts" width="900">

## Resetting

| What | How |
|---|---|
| One setting | The **↶** arrow at the end of its line. |
| A whole page | **Reset this page** at the top of the page (it shows how many settings you changed). |
| One kind of place | **Reset** on its line in **Places**. |
| Every decoration | **Remove all** on the **Decorations** page. |
| Everything at once | Stop the server, delete `rklchristmas/data/settings.json` and / or `locations.json`, start it. |

## Where it is saved

| File | Holds |
|---|---|
| `rklchristmas/data/settings.json` | The settings you changed (only those; the rest come from the config files). |
| `rklchristmas/data/locations.json` | The places and decorations you placed. |

Keep the `data` folder when you update the pack. Player progress (Cheer, advent doors …) is saved on the server
itself, not in these files.

## Chat commands

The panel does everything, but these work from the chat (admins) and from the server console:

| Command | Does |
|---|---|
| `/ytadmin` | Open the admin panel |
| `/ytseason on` · `off` · `auto` | Force the season on / off, or follow the dates |
| `/ytsnow on` · `off` | Snow on the ground |
| `/ytnight start [zone]` · `/ytnight stop` | Start / stop the Long Night |
| `/ytgifts respawn` | Deal every gift again |
| `/yttree add [amount]` · `/yttree reset` | Add ornaments to the tree / empty it |
| `/ytadvent [day]` · `/ytadvent off` | Test the calendar on a day / back to the real date |
| `/ytcheer [player id] [amount]` | Give (or with a minus, take) Cheer |
| `/ytedit` | Show / hide every spot as a marker |
| `/ytadd [kind]` | Add a spot where you stand. `/ytadd zones 120 Market Square` (radius, name) · `/ytadd decor [model]` |
| `/ytdel [kind]` | Remove the nearest spot of that kind |
| `/ytreset [kind]` | Back to the pack's sample spots |
| `/ytgoto [kind] [number]` | Teleport to a spot |
| `/ytcoords` | Everyone: copy your position, for config files |

Kinds: `gifts`, `doors`, `kitchens`, `snow`, `frostberry`, `wintermint`, `pinecone`, `tree`, `zones`, `decor`.
All command names can be changed in `config/config.lua` → `Config.Admin.Commands`.
