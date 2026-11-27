<div align="center">

# RKL Yuletide — a Christmas event for FiveM

**Seven Christmas activities, a red festive UI and an admin panel that controls everything in game.**
Free for every server. ESX, QBCore, Qbox or no framework at all.

### ✨ [Open the interactive guide](https://rklgaming.github.io/rklchristmas/) ✨

Try the real menus in your browser, install step by step, and look up every item, setting and fix.

<img src="docs/img/almanac_profile.webp" alt="The Yule Almanac" width="900">

**[Install](docs/install.md)** ·
**[How to play](docs/playing.md)** ·
**[Admin panel](docs/admin-panel.md)** ·
**[How do I …?](docs/how-to.md)** ·
**[Every setting](docs/settings.md)** ·
**[Problems & fixes](docs/troubleshooting.md)** ·
**[For developers](docs/developers.md)**

</div>

---

## What you get

| | |
|---|---|
| 🎁 **Gift Hunt** | Presents appear around the map. Unwrap them for Cheer and loot. Some are frost-hexed: more Cheer, and a winter mischief on you. |
| 🎶 **Caroling** | Knock on a door and sing: notes slide to a bell, press **SPACE** on each. A good carol earns a gift, a sour one a snowball in the face. |
| ❄️ **Winter Mischief** | 8 funny hexes: Frozen Solid, Whiteout, Black Ice, a Frostbitten Stalker, Rudolph's Nose, Snowbound, Eggnog Haze, Carol Fever. |
| ☕ **Yule Kitchen** | Gather Frostberries, Winter Mint and Silverpine Cones, then cook 7 treats with a stirring mini-game. |
| 🎄 **Great Yule Tree** | One tree for the whole server. Everyone hangs ornaments; every stage lights it up and rewards all who helped. |
| 📅 **Advent Calendar** | One door per real day, December 1 to 25. |
| 🌙 **The Long Night** | A boss event: a blizzard, waves of the Frostbitten, then the Frost Beast. Starts by itself at set times. |
| ⛄ **Snow** | Snow on the ground for everyone while the season runs, and snow piles to pack snowballs. |
| 🏆 **Rewards** | A score (Cheer), a leaderboard and milestone rewards. |
| 👑 **Admin panel** | `/ytadmin`: every rule, every reward list and every place, live. Place things with the mouse. Decorate the map. |

<p align="center">
  <img src="docs/img/almanac_advent.webp" alt="Advent Calendar" width="440">
  <img src="docs/img/admin_overview.webp" alt="Admin panel" width="440"><br>
  <sub>Left: the Advent Calendar. Right: the admin panel.</sub>
</p>

<p align="center">
  <img src="docs/img/carol.webp" alt="Caroling mini-game" width="440">
  <img src="docs/img/kitchen.webp" alt="Yule Kitchen" width="440"><br>
  <sub>Left: the caroling mini-game. Right: the Yule Kitchen.</sub>
</p>

## Install in 5 steps

> More detail, with every framework and inventory: **[docs/install.md](docs/install.md)**

1. **Get the pack**: it is a **free download on Tebex** (ask for the link in our [Discord](https://discord.gg/sBFhxRBJvX)). Unzip it.
2. **Copy the `rklchristmas` folder** into your server's `resources` folder. The folder must keep the name `rklchristmas`.
3. **Add to `server.cfg`**, after your framework and inventory:
   ```cfg
   ensure rklchristmas
   ```
4. **Add the items** to your inventory (ox_inventory: paste `rklchristmas/install/items/ox_inventory.lua` into
   `ox_inventory/data/items.lua`) and copy the pictures from `rklchristmas/install/images` into
   `ox_inventory/web/images`. QBCore and ESX: see the [install guide](docs/install.md#3-add-the-items).
   No inventory? Skip this: the pack has its own satchel.
5. **Restart the server** (a full restart the first time, so the Christmas props load).

Then, in game:

| Who | Press / type | Opens |
|---|---|---|
| Everyone | **F10** or `/christmas` | The Yule Almanac (profile, advent, tree, rewards, recipes) |
| Admins | `/ytadmin` | The admin panel |

Admins of your framework (ESX `owner` / `admin` / `superadmin`, QBCore and Qbox `god` / `admin`) can open the panel
with no extra setup.

## First things to do as an admin

The pack comes with sample spots on the normal GTA map. Put them where you want them:

1. Type `/ytadmin` → **Places**.
2. Click **Place with the mouse** next to *Gift spot*, aim at the ground, click. Press **Backspace** when you are done.
3. Do the same for the tree, carol doors, kitchens, snow piles and the three ingredient bushes.
4. Optional: **Decorations** → pick a Christmas prop → click to place it. Decorations disappear by themselves when
   the season ends.

Everything you do is saved at once and every player sees it at once. No restart, no files to edit.
More: **[admin panel guide](docs/admin-panel.md)** · **[how do I …?](docs/how-to.md)**

## Good to know

- **Season:** the event runs from **November 25 to January 6** by itself (change it in the panel, or force it on / off).
- **No database needed.** Progress is saved on the server by itself.
- **Your changes are in `rklchristmas/data`.** Keep that folder when you update the pack.
- **English and Tagalog** texts are included; add your own language in `rklchristmas/locales`.
- **Built for big servers:** props spawn only near players, boss-event updates only go to players near the zone.

## Help

Something not working? See **[Problems & fixes](docs/troubleshooting.md)**, or ask in our
**[Discord](https://discord.gg/sBFhxRBJvX)**.

> This repository holds the guide only. The pack itself is a free download on Tebex.
