# How do I …?

[Back to the guide](../README.md) · [Admin panel](admin-panel.md) · [Every setting](settings.md)

Step-by-step answers. Everything here is done in game with `/ytadmin`, nothing to code.

**Places**
- [Put the gifts, doors, tree … on my map](#put-the-gifts-doors-tree--on-my-map)
- [Move the Great Yule Tree](#move-the-great-yule-tree)
- [Add a place for the Long Night](#add-a-place-for-the-long-night)
- [Decorate a town for Christmas](#decorate-a-town-for-christmas)

**The event**
- [Change when the season starts and ends](#change-when-the-season-starts-and-ends)
- [Turn the event on or off right now](#turn-the-event-on-or-off-right-now)
- [Turn one activity off](#turn-one-activity-off)
- [Turn off the snow (or force snowy weather)](#turn-off-the-snow-or-force-snowy-weather)
- [Change the language](#change-the-language)

**Rewards**
- [Change what a gift gives](#change-what-a-gift-gives)
- [Give an item of my own server as a reward](#give-an-item-of-my-own-server-as-a-reward)
- [Change the milestones](#change-the-milestones)
- [Change the advent gifts](#change-the-advent-gifts)
- [Make the Great Yule Tree easier or harder](#make-the-great-yule-tree-easier-or-harder)
- [Change a recipe](#change-a-recipe)

**The Long Night**
- [Change when the Long Night starts](#change-when-the-long-night-starts)
- [Use my own ped as the boss](#use-my-own-ped-as-the-boss)
- [Make the Long Night easier or harder](#make-the-long-night-easier-or-harder)

**Other**
- [Make caroling easier](#make-caroling-easier)
- [Remove a mischief players hate](#remove-a-mischief-players-hate)
- [Start a fresh leaderboard next year](#start-a-fresh-leaderboard-next-year)
- [Undo everything I changed](#undo-everything-i-changed)

---

## Put the gifts, doors, tree … on my map

The pack starts with sample spots on the normal GTA map (Legion Square, Grove Street, Paleto …). On a custom map, move
them:

1. `/ytadmin` → **Places**.
2. Switch on **Show every spot in the world** to see where they are now.
3. Sample spots you don't want: on the **Gift spot** line click **List**, then **×** next to them.
4. Click **Place with the mouse**, aim, left-click on every place you want a gift. **Backspace** when done.
5. Repeat for **Carol door**, **Yule Kitchen**, **Snow pile**, the three bushes and the **Great Yule Tree**.

Gift spots are only *possible* places: 20 gifts are out at a time, at random spots of your list. Add more spots
than 20 so they move around.

## Move the Great Yule Tree

`/ytadmin` → **Places** → **Great Yule Tree** → **Move with the mouse** (or stand there and click **Move here**).
There is one tree; it moves, the ornaments hung so far stay.

## Add a place for the Long Night

`/ytadmin` → **Places** → **Long Night zone**: type the radius (how big the fight area is, 20–300 m) and a name
(shown to players: *The Long Night falls on Market Square*), then **Place with the mouse** and click the centre.
Pick open ground: the Frostbitten must be able to walk out of the snow there.

## Decorate a town for Christmas

`/ytadmin` → **Decorations** → click a model (say *Town square tree*) → aim → left-click. Turn it with the mouse
wheel, raise it with **Page Up** (lanterns, wreaths on walls). Keep clicking to place more of the same; **Backspace**
to pick another model. They disappear by themselves when the season ends.

Any prop of your server can be a decoration: type its model name in the *or type any model name* box.

## Change when the season starts and ends

`/ytadmin` → **Season** → *Starts: month / day* and *Ends: month / day*. The season can go over New Year
(November 25 → January 6 is the start value).

## Turn the event on or off right now

`/ytadmin` → **Overview** → **Season**: **Force on** or **Force off**. **By date** goes back to the dates.
(Chat: `/ytseason on`, `/ytseason off`, `/ytseason auto`.)

## Turn one activity off

Every activity has a switch at the top of its page: **Gift Hunt is on**, **Caroling is on**, **Yule Kitchen is on**,
**Gathering is on**, **Snow piles are on**, **The Great Yule Tree is on**, **The Advent Calendar is on**,
**The Long Night is on**, **Seasonal decorations are on**. Switch it off: it disappears for every player at once.

## Turn off the snow (or force snowy weather)

- Snow on the ground: `/ytadmin` → **Overview** → **Snow on the ground**.
- A snowy sky all season: **Season** → *Weather during the season* → `XMAS` (or `SNOWLIGHT`, `BLIZZARD`).
  Leave it on *none* if your weather script should decide. If your weather script keeps fighting it, see
  [Problems & fixes](troubleshooting.md#the-weather-keeps-changing-back).

## Change the language

`/ytadmin` → **Season** → *Language*: `en` (English) or `tl` (Tagalog). Your own language: copy
`locales/en.lua` to `locales/xx.lua`, translate it, add it to `fxmanifest.lua` and to the list in
`shared/settings.lua` (see [developers](developers.md#translations)).

## Change what a gift gives

`/ytadmin` → **Gift Hunt** → *Loot of every gift*. Every row is rolled on its own: *Chance %* 40 = in 4 gifts of 10.
Change the numbers, **+ Add a row** for something new, **×** to remove one, then **Save**.
*Extra loot of a hexed gift* is added on top for frost-hexed gifts.

## Give an item of my own server as a reward

In any reward or loot list, pick **Other item…** in the *Gives* box and type the item's name exactly as your
inventory knows it (for example `water_bottle` or `lockpick`). For money pick **Cash** or **Bank**.

## Change the milestones

`/ytadmin` → **Season** → *Rewards unlocked by total Cheer*. Each row: the Cheer needed, a title, and its own reward
list (**+ Add** inside the row). **Save**. The list is kept in order of Cheer.

> Tip: while a season is running, change rewards and add *higher* milestones, but don't put a new one between
> existing ones: claims are remembered by their place in the list.

## Change the advent gifts

`/ytadmin` → **Advent** → *Gift of every day*: one list per day. Empty days give *Gift of a day that has none*.
To test: **Overview** → **Advent Calendar** → type a day → **Pretend it is this day**, open it in your menu (F10),
then **Real date**.

## Make the Great Yule Tree easier or harder

`/ytadmin` → **Yule Tree** → *Stages of the tree*: change the ornaments each stage needs, its title, its lights and its
rewards. Want ornaments to drop more often? Raise the *Yule Ornament* chance in **Gift Hunt** → *Loot of every gift*.
To push the server along for an event: **Overview** → **Add ornaments**.

## Change a recipe

`/ytadmin` → **Yule Kitchen** → *Recipe: …* → change *Ingredients* (any item, any amount) and *Makes*. **Save**.

## Change when the Long Night starts

`/ytadmin` → **The Long Night** → *Starts by itself at (server time)*: one row per start time. Empty the list and it
only starts when an admin starts it (**Overview** → **Start**). *Players online needed* stops it starting on an empty
server.

## Use my own ped as the boss

`/ytadmin` → **The Long Night** → *The boss* → *Model*: type the ped's model name (any ped streamed on your server,
or any GTA ped). Give it a *Name* (players see it in the banner and the health bar), a *Weapon* (empty = bare hands)
and its *Health*. If the model can't be found, the pack uses *Fallback model* and prints a line in the server console.

## Make the Long Night easier or harder

`/ytadmin` → **The Long Night**:

- *Waves*: how many Frostbitten per wave (and how many waves).
- *Health* of the Frostbitten and of the boss; *Extra health per player* makes it scale with the crowd (the game
  caps it at 8,000).
- *Frost Nova* (every …, radius, damage), *Ice Prison* (0 = off), *Frostbitten per summon*.
- *Time limit*: how long players have.

## Make caroling easier

`/ytadmin` → **Caroling** → *Carol minigame*: lower *Speed*, raise *Timing window*, lower *Notes needed for a good
carol*. Or switch the mini-game off: then a dice roll (*Naughty chance without the minigame*) decides.

## Remove a mischief players hate

`/ytadmin` → **Mischief** → switch *In the pool* off for that one. Or lower its *Weight* so it comes up less often,
or shorten *Lasts*.

## Start a fresh leaderboard next year

In `config/config.lua` change `Config.Season.Id = '2026'` to `'2027'` and restart the resource. Cheer, milestones,
advent doors and the tree start again from zero; the old season stays saved under its own id.

## Undo everything I changed

- One setting: its **↶** arrow. One page: **Reset this page**.
- Places of one kind: **Reset** in **Places**. Decorations: **Remove all**.
- Everything: stop the server and delete `rklchristmas/data/settings.json` (settings) and / or
  `rklchristmas/data/locations.json` (places and decorations).
