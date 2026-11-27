# Install

[Back to the guide](../README.md)

About 5 minutes. You only need to copy one folder, add one line, and add the items to your inventory.

- [1. What you need](#1-what-you-need)
- [2. Copy the folder and add it to server.cfg](#2-copy-the-folder-and-add-it-to-servercfg)
- [3. Add the items](#3-add-the-items)
- [4. Admins](#4-admins)
- [5. Start and check](#5-start-and-check)
- [Updating to a new version](#updating-to-a-new-version)
- [Removing it after Christmas](#removing-it-after-christmas)

---

## 1. What you need

| | |
|---|---|
| **FiveM server** | With OneSync on (txAdmin servers have it on by default). |
| **Framework** | ESX Legacy, QBCore, Qbox — or none. The pack finds yours by itself. |
| **Inventory** | ox_inventory, qb-inventory (and its ps / lj copies), the ESX default inventory — or none: then the pack keeps the items in its own *Yule Satchel*, shown in the menu. |
| **Database** | Not needed. Progress is saved on the server by itself. |
| **Other scripts** | None. The Christmas props come with the pack. |

## 2. Copy the folder and add it to server.cfg

1. Download the pack: it is **free on Tebex** (ask for the link in our [Discord](https://discord.gg/sBFhxRBJvX)). Unzip it.
2. Inside you find a folder called **`rklchristmas`**. Copy it into your server's `resources` folder
   (any sub-folder such as `resources/[events]` works too).
   > ⚠️ The folder must be called exactly `rklchristmas` (not `rklchristmas-1.3.0`, `rklchristmas (1)` …).
3. Open `server.cfg` (txAdmin: **CFG Editor**) and add the line **after** your framework and inventory:

   ```cfg
   ensure ox_inventory     # (your inventory, already there)
   ensure rklchristmas
   ```

## 3. Add the items

The pack has 17 items (ingredients, treats, ornaments, gifts). Pick your inventory:

<details open>
<summary><b>ox_inventory (also Qbox)</b></summary>

1. Open `rklchristmas/install/items/ox_inventory.lua`, copy everything below the two comment lines.
2. Open `ox_inventory/data/items.lua` and paste it **inside** the big list, just before the last `}`.
3. Copy all pictures from `rklchristmas/install/images` into `ox_inventory/web/images`.

The treats are usable straight from the inventory (they point to `rklchristmas.useItem`).
</details>

<details>
<summary><b>QBCore + qb-inventory / ps-inventory / lj-inventory</b></summary>

1. Open `rklchristmas/install/items/qb-core.lua`, copy the lines.
2. Open `qb-core/shared/items.lua` and paste them inside the item list.
3. Copy all pictures from `rklchristmas/install/images` into `qb-inventory/html/images` (or your inventory's image folder).
</details>

<details>
<summary><b>ESX default inventory</b></summary>

1. Run `rklchristmas/install/items/esx.sql` on your database (HeidiSQL, phpMyAdmin …).
2. Pictures: only needed if your inventory shows pictures; copy them where it reads them.
</details>

<details>
<summary><b>No inventory / standalone</b></summary>

Nothing to do. Items go into the built-in **Yule Satchel**: players open the menu (**F10**) → **Satchel** and use
treats from there.
</details>

> **Snowballs** are the normal GTA snowball. On ox_inventory they are given as the `WEAPON_SNOWBALL` item (it is in
> ox_inventory already); everywhere else they go straight into the player's hands.

## 4. Admins

Who may open the admin panel (`/ytadmin`):

| Framework | Admins with no extra setup |
|---|---|
| ESX | players in the group `owner`, `admin` or `superadmin` |
| QBCore | players with the permission `god` or `admin` |
| Qbox | players with the permission `god` or `admin` |
| Anything | anyone with the ACE below |

To give the panel to a group by ACE (works on every framework), add to `server.cfg`:

```cfg
add_ace group.admin yuletide.admin allow
```

The groups can be changed in `rklchristmas/config/config.lua` → `Config.Admin.Groups`.

## 5. Start and check

1. **Restart the whole server** the first time (the Christmas props are new files; `ensure` alone does not load them
   for players who are already connected).
2. The server console shows:
   ```
   [rklchristmas] framework: esx | inventory: ox_inventory
   ```
3. In game press **F10**: the Yule Almanac opens. The chip under your name says **Yuletide is here** when the season is on.
4. As an admin, type `/ytadmin` and go to **Places** to put the gifts, the tree, the doors and the rest where you want
   them. See the [admin panel guide](admin-panel.md).

Not working? → [Problems & fixes](troubleshooting.md)

---

## Updating to a new version

1. Stop the resource (`stop rklchristmas`) or the server.
2. **Keep your `rklchristmas/data` folder.** It holds everything you changed in the admin panel
   (`settings.json`) and every spot and decoration you placed (`locations.json`).
3. Replace every other file with the new version, put your `data` folder back.
4. Start it again. A full restart is only needed when the update changed the props (the `stream` folder).

Player progress (Cheer, advent doors, milestones) is saved on the server, not in the folder, so it is safe either way.

## Removing it after Christmas

You don't have to: after **January 6** the event switches itself off. Gifts, doors, kitchens, snow and
decorations disappear; the menu shows *The season is over*. It wakes up again on November 25.

Want a fresh leaderboard next year? Change `Config.Season.Id` in `config/config.lua` (for example `'2027'`).
