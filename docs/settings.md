# Every setting

[Back to the guide](../README.md) · [Admin panel](admin-panel.md)

All 223 settings of the admin panel (`/ytadmin`), page by page, with the value the pack starts with.
Change them in game: the change is saved in `data/settings.json`, reaches every player at once and stays after a
restart. The **Reset** button next to a setting brings back the value below.

The **Config** column is the line in the config files the default comes from, if you prefer to change the default
itself (then restart the resource).

**Pages:** [Season](#season) · [Gift Hunt](#gift-hunt) · [Caroling](#caroling) · [Mischief](#mischief) · [Yule Kitchen](#yule-kitchen) · [Gathering](#gathering) · [Treats](#treats) · [Snow Piles](#snow-piles) · [Yule Tree](#yule-tree) · [Advent](#advent) · [The Long Night](#the-long-night) · [Decorations](#decorations)

## Season

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Always on<br><sub>Ignore the dates below</sub> | Off | On / Off | `Season.AlwaysOn` in `config/config.lua` |
| Starts: month | 11 | 1 – 12 | `Season.Start.month` in `config/config.lua` |
| Starts: day | 25 | 1 – 31 | `Season.Start.day` in `config/config.lua` |
| Ends: month | 1 | 1 – 12 | `Season.Finish.month` in `config/config.lua` |
| Ends: day | 6 | 1 – 31 | `Season.Finish.day` in `config/config.lua` |

**Winter look**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Snow on the ground<br><sub>For every player while the season runs</sub> | On | On / Off | `Ambience.GroundSnow` in `config/config.lua` |
| Footprints and tyre tracks | On | On / Off | `Ambience.Footsteps` in `config/config.lua` |
| Weather during the season<br><sub>Empty = leave the weather to your weather script</sub> | (empty) | `none` / `XMAS` / `SNOWLIGHT` / `SNOW` / `BLIZZARD` / `FOGGY` / `OVERCAST` / `CLEAR` | `Ambience.Weather` in `config/config.lua` |

**General**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Language | `en` | `en` / `tl` | `Locale` in `config/config.lua` |
| Name of the score | `Cheer` | text | `Cheer.Label` in `config/config.lua` |
| Death clears mischief | On | On / Off | `ClearMischiefOnDeath` in `config/config.lua` |
| Immunity after a mischief | 20 s | 0 – 600 | `MischiefImmunityAfter` in `config/mischief.lua` |

**Milestones**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Rewards unlocked by total Cheer<br><sub>Claimed from the Almanac</sub> | 5 rows | list of milestones, each with its own rewards | `Milestones` in `config/config.lua` |

## Gift Hunt

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Gift Hunt is on | On | On / Off | `Gifts.Enabled` in `config/gifts.lua` |
| Mode<br><sub>global = shared gifts, first player wins. personal = every player can open every spot once</sub> | `global` | `global` / `personal` | `Gifts.Mode` in `config/gifts.lua` |
| Gifts on the map at once | 20 | 1 – 250 | `Gifts.ActiveCount` in `config/gifts.lua` |
| Respawn | 240 s | 5 – 7200 | `Gifts.RespawnSeconds` in `config/gifts.lua` |
| Frost-hexed chance | 15 % | 0 – 100 % | `Gifts.HexedChance` in `config/gifts.lua` |
| Hexed gifts look different | On | On / Off | `Gifts.HexedLooksDifferent` in `config/gifts.lua` |
| Unwrap time | 2500 ms | 300 – 20000 | `Gifts.UnwrapTime` in `config/gifts.lua` |
| Reach | 2 m | 0.8 – 6 | `Gifts.InteractDistance` in `config/gifts.lua` |
| Seen from | 80 m | 20 – 300 | `Gifts.RenderDistance` in `config/gifts.lua` |
| Cheer: gift | 1 | 0 – 1000 | `Gifts.Cheer.normal` in `config/gifts.lua` |
| Cheer: hexed gift | 3 | 0 – 1000 | `Gifts.Cheer.hexed` in `config/gifts.lua` |
| Map blip on every gift<br><sub>Makes the hunt easy</sub> | Off | On / Off | `Gifts.Blips.Enabled` in `config/gifts.lua` |

**Models**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Gift model | `rkl_yule_gift` | text | `Gifts.Model` in `config/gifts.lua` |
| Hexed gift model | `rkl_yule_gift_frost` | text | `Gifts.HexedModel` in `config/gifts.lua` |
| Fallback model<br><sub>Used when the models above are not on the server</sub> | `xs_prop_trophy_presents_01a` | text | `Gifts.FallbackModel` in `config/gifts.lua` |

**Loot**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Loot of every gift<br><sub>Every row is rolled on its own</sub> | 5 rows | loot list: every row has its own chance | `Gifts.Loot` in `config/gifts.lua` |
| Extra loot of a hexed gift | 2 rows | loot list: every row has its own chance | `Gifts.HexedLoot` in `config/gifts.lua` |

## Caroling

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Caroling is on | On | On / Off | `Caroling.Enabled` in `config/caroling.lua` |
| Knock time | 1800 ms | 300 – 10000 | `Caroling.KnockTime` in `config/caroling.lua` |
| Reach | 1.8 m | 0.8 – 6 | `Caroling.InteractDistance` in `config/caroling.lua` |
| Same door again after | 1800 s | 0 – 86400 | `Caroling.DoorCooldown` in `config/caroling.lua` |
| Carols per player per day<br><sub>0 = no limit</sub> | 40 | 0 – 1000 | `Caroling.DailyLimit` in `config/caroling.lua` |
| An item is needed to carol | Off | On / Off | `Caroling.RequireItem` in `config/caroling.lua` |
| That item | `yt_candy_cane` | any item name | `Caroling.RequiredItem` in `config/caroling.lua` |

**Carol minigame**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Minigame is on<br><sub>Off = a simple dice roll</sub> | On | On / Off | `Caroling.Minigame.Enabled` in `config/caroling.lua` |
| Speed | 1 x | 0.4 – 2.5 | `Caroling.Minigame.Speed` in `config/caroling.lua` |
| Timing window<br><sub>Bigger = easier</sub> | 0.16 s | 0.06 – 0.4 | `Caroling.Minigame.Window` in `config/caroling.lua` |
| Notes needed for a good carol | 60 % | 0 – 100 % | `Caroling.Minigame.PassRatio` in `config/caroling.lua` |
| Naughty chance without the minigame | 30 % | 0 – 100 % | `Caroling.NaughtyChance` in `config/caroling.lua` |
| Grumpy villager chance | 8 % | 0 – 100 % | `Caroling.GrumpChance` in `config/caroling.lua` |
| Bonus for a perfect carol | On | On / Off | `Caroling.PerfectBonus` in `config/caroling.lua` |

**Cheer**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Good carol | 2 | 0 – 1000 | `Caroling.Cheer.nice` in `config/caroling.lua` |
| Perfect carol | 3 | 0 – 1000 | `Caroling.Cheer.perfect` in `config/caroling.lua` |
| Sour carol | 1 | 0 – 1000 | `Caroling.Cheer.naughty` in `config/caroling.lua` |

**Villager**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| A villager opens the door | On | On / Off | `Caroling.Npc.Enabled` in `config/caroling.lua` |
| Map blip on every door | Off | On / Off | `Caroling.Blips.Enabled` in `config/caroling.lua` |

**Gifts**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Gift for a good carol<br><sub>One row is picked, heavier rows more often</sub> | 5 rows | loot list: one row is picked, heavier rows more often | `Caroling.Treats` in `config/caroling.lua` |
| Extra gift for a perfect carol | 3 rows | loot list: one row is picked, heavier rows more often | `Caroling.Perfect` in `config/caroling.lua` |

## Mischief


**Black Ice**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| In the pool | On | On / Off | `Mischief.black_ice.enabled` in `config/mischief.lua` |
| Weight<br><sub>Higher = picked more often</sub> | 12 | 1 – 1000 | `Mischief.black_ice.weight` in `config/mischief.lua` |
| Lasts | 25 s | 2 – 600 | `Mischief.black_ice.duration` in `config/mischief.lua` |

**Carol Fever**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| In the pool | On | On / Off | `Mischief.carol_fever.enabled` in `config/mischief.lua` |
| Weight<br><sub>Higher = picked more often</sub> | 10 | 1 – 1000 | `Mischief.carol_fever.weight` in `config/mischief.lua` |
| Lasts | 10 s | 2 – 600 | `Mischief.carol_fever.duration` in `config/mischief.lua` |

**Eggnog Haze**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| In the pool | On | On / Off | `Mischief.eggnog.enabled` in `config/mischief.lua` |
| Weight<br><sub>Higher = picked more often</sub> | 12 | 1 – 1000 | `Mischief.eggnog.weight` in `config/mischief.lua` |
| Lasts | 30 s | 2 – 600 | `Mischief.eggnog.duration` in `config/mischief.lua` |

**Frozen Solid**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| In the pool | On | On / Off | `Mischief.frozen.enabled` in `config/mischief.lua` |
| Weight<br><sub>Higher = picked more often</sub> | 10 | 1 – 1000 | `Mischief.frozen.weight` in `config/mischief.lua` |
| Lasts | 6 s | 2 – 600 | `Mischief.frozen.duration` in `config/mischief.lua` |

**Rudolph's Nose**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| In the pool | On | On / Off | `Mischief.red_nose.enabled` in `config/mischief.lua` |
| Weight<br><sub>Higher = picked more often</sub> | 14 | 1 – 1000 | `Mischief.red_nose.weight` in `config/mischief.lua` |
| Lasts | 60 s | 2 – 600 | `Mischief.red_nose.duration` in `config/mischief.lua` |

**Snowbound**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| In the pool | On | On / Off | `Mischief.snowbound.enabled` in `config/mischief.lua` |
| Weight<br><sub>Higher = picked more often</sub> | 12 | 1 – 1000 | `Mischief.snowbound.weight` in `config/mischief.lua` |
| Lasts | 30 s | 2 – 600 | `Mischief.snowbound.duration` in `config/mischief.lua` |
| Walking speed | 0.65 x | 0.2 – 1 | `Mischief.snowbound.moveRate` in `config/mischief.lua` |

**Frostbitten Stalker**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| In the pool | On | On / Off | `Mischief.stalker.enabled` in `config/mischief.lua` |
| Weight<br><sub>Higher = picked more often</sub> | 10 | 1 – 1000 | `Mischief.stalker.weight` in `config/mischief.lua` |
| Lasts | 40 s | 2 – 600 | `Mischief.stalker.duration` in `config/mischief.lua` |
| Health | 150 | 10 – 5000 | `Mischief.stalker.health` in `config/mischief.lua` |
| Damage per hit | 8 | 0 – 200 | `Mischief.stalker.damage` in `config/mischief.lua` |

**Whiteout**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| In the pool | On | On / Off | `Mischief.whiteout.enabled` in `config/mischief.lua` |
| Weight<br><sub>Higher = picked more often</sub> | 12 | 1 – 1000 | `Mischief.whiteout.weight` in `config/mischief.lua` |
| Lasts | 22 s | 2 – 600 | `Mischief.whiteout.duration` in `config/mischief.lua` |

## Yule Kitchen

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Yule Kitchen is on | On | On / Off | `Kitchen.Enabled` in `config/kitchen.lua` |
| Bake time | 3500 ms | 500 – 20000 | `Kitchen.BakeTime` in `config/kitchen.lua` |
| Cheer per bake | 2 | 0 – 1000 | `Kitchen.Cheer` in `config/kitchen.lua` |
| Reach | 2.4 m | 0.8 – 6 | `Kitchen.InteractDistance` in `config/kitchen.lua` |
| A baker stands at the kitchen | On | On / Off | `Kitchen.Baker.Enabled` in `config/kitchen.lua` |
| Map blip | On | On / Off | `Kitchen.Blip.Enabled` in `config/kitchen.lua` |
| Kitchen model | `rkl_yule_kitchen` | text | `Kitchen.Model` in `config/kitchen.lua` |
| Fallback model | `prop_hobo_stove_01` | text | `Kitchen.FallbackModel` in `config/kitchen.lua` |

**Stir minigame**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Minigame is on | On | On / Off | `Kitchen.Minigame.Enabled` in `config/kitchen.lua` |
| Good stirs needed | 3 | 1 – 10 | `Kitchen.Minigame.Rounds` in `config/kitchen.lua` |
| Speed | 1 x | 0.4 – 3 | `Kitchen.Minigame.Speed` in `config/kitchen.lua` |
| Zone size<br><sub>Bigger = easier</sub> | 0.18 | 0.05 – 0.5 | `Kitchen.Minigame.ZoneSize` in `config/kitchen.lua` |
| Misses allowed | 2 | 0 – 10 | `Kitchen.Minigame.MaxMisses` in `config/kitchen.lua` |
| A failed bake costs the ingredients | On | On / Off | `Kitchen.Fail.LoseIngredients` in `config/kitchen.lua` |

**Recipe: Hearthfire Cocoa**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Makes | 1 | 1 – 50 | `Kitchen.Recipes.cocoa.amount` in `config/kitchen.lua` |
| Ingredients | 2 rows | ingredient list | `Kitchen.Recipes.cocoa.ingredients` in `config/kitchen.lua` |

**Recipe: Spiced Wassail**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Makes | 1 | 1 – 50 | `Kitchen.Recipes.wassail.amount` in `config/kitchen.lua` |
| Ingredients | 2 rows | ingredient list | `Kitchen.Recipes.wassail.ingredients` in `config/kitchen.lua` |

**Recipe: Gingerbread Runner**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Makes | 1 | 1 – 50 | `Kitchen.Recipes.gingerbread.amount` in `config/kitchen.lua` |
| Ingredients | 2 rows | ingredient list | `Kitchen.Recipes.gingerbread.ingredients` in `config/kitchen.lua` |

**Recipe: Reindeer Tonic**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Makes | 1 | 1 – 50 | `Kitchen.Recipes.reindeer.amount` in `config/kitchen.lua` |
| Ingredients | 2 rows | ingredient list | `Kitchen.Recipes.reindeer.ingredients` in `config/kitchen.lua` |

**Recipe: Peppermint Ward**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Makes | 1 | 1 – 50 | `Kitchen.Recipes.peppermint.amount` in `config/kitchen.lua` |
| Ingredients | 2 rows | ingredient list | `Kitchen.Recipes.peppermint.ingredients` in `config/kitchen.lua` |

**Recipe: Starlight Cordial**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Makes | 1 | 1 – 50 | `Kitchen.Recipes.starlight.amount` in `config/kitchen.lua` |
| Ingredients | 3 rows | ingredient list | `Kitchen.Recipes.starlight.ingredients` in `config/kitchen.lua` |

**Recipe: Frostveil Elixir**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Makes | 1 | 1 – 50 | `Kitchen.Recipes.frostveil.amount` in `config/kitchen.lua` |
| Ingredients | 2 rows | ingredient list | `Kitchen.Recipes.frostveil.ingredients` in `config/kitchen.lua` |

## Gathering

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Gathering is on | On | On / Off | `Gathering.Enabled` in `config/gathering.lua` |
| Reach | 1.8 m | 0.8 – 6 | `Gathering.InteractDistance` in `config/gathering.lua` |
| Seen from | 70 m | 20 – 300 | `Gathering.RenderDistance` in `config/gathering.lua` |

**Frostberry Bush**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Gather time | 4000 ms | 300 – 20000 | `Gathering.Nodes.frostberry.time` in `config/gathering.lua` |
| Respawn | 600 s | 5 – 86400 | `Gathering.Nodes.frostberry.respawn` in `config/gathering.lua` |
| Gives at least | 1 | 1 – 100 | `Gathering.Nodes.frostberry.min` in `config/gathering.lua` |
| Gives at most | 2 | 1 – 100 | `Gathering.Nodes.frostberry.max` in `config/gathering.lua` |
| Only at night | Off | On / Off | `Gathering.Nodes.frostberry.nightOnly` in `config/gathering.lua` |
| Cheer | 0 | 0 – 1000 | `Gathering.Nodes.frostberry.cheer` in `config/gathering.lua` |
| Model | (empty) | text | `Gathering.Nodes.frostberry.model` in `config/gathering.lua` |
| Fallback model | `prop_snow_bush_01_a` | text | `Gathering.Nodes.frostberry.fallbackModel` in `config/gathering.lua` |

**Silverpine**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Gather time | 3500 ms | 300 – 20000 | `Gathering.Nodes.pinecone.time` in `config/gathering.lua` |
| Respawn | 600 s | 5 – 86400 | `Gathering.Nodes.pinecone.respawn` in `config/gathering.lua` |
| Gives at least | 1 | 1 – 100 | `Gathering.Nodes.pinecone.min` in `config/gathering.lua` |
| Gives at most | 2 | 1 – 100 | `Gathering.Nodes.pinecone.max` in `config/gathering.lua` |
| Only at night | Off | On / Off | `Gathering.Nodes.pinecone.nightOnly` in `config/gathering.lua` |
| Cheer | 0 | 0 – 1000 | `Gathering.Nodes.pinecone.cheer` in `config/gathering.lua` |
| Model | (empty) | text | `Gathering.Nodes.pinecone.model` in `config/gathering.lua` |
| Fallback model | `prop_snow_bush_04` | text | `Gathering.Nodes.pinecone.fallbackModel` in `config/gathering.lua` |

**Winter Mint**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Gather time | 3000 ms | 300 – 20000 | `Gathering.Nodes.wintermint.time` in `config/gathering.lua` |
| Respawn | 480 s | 5 – 86400 | `Gathering.Nodes.wintermint.respawn` in `config/gathering.lua` |
| Gives at least | 1 | 1 – 100 | `Gathering.Nodes.wintermint.min` in `config/gathering.lua` |
| Gives at most | 1 | 1 – 100 | `Gathering.Nodes.wintermint.max` in `config/gathering.lua` |
| Only at night | Off | On / Off | `Gathering.Nodes.wintermint.nightOnly` in `config/gathering.lua` |
| Cheer | 0 | 0 – 1000 | `Gathering.Nodes.wintermint.cheer` in `config/gathering.lua` |
| Model | (empty) | text | `Gathering.Nodes.wintermint.model` in `config/gathering.lua` |
| Fallback model | `prop_snow_flower_01` | text | `Gathering.Nodes.wintermint.fallbackModel` in `config/gathering.lua` |

## Treats


**Burnt Cookie**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Damage | 10 hp | 0 – 200 | `Treats.yt_burnt_cookie.damage` in `config/treats.lua` |

**Candy Cane**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Heals | 5 hp | 0 – 500 | `Treats.yt_candy_cane.heal` in `config/treats.lua` |
| Sugar rush | 10 s | 0 – 600 | `Treats.yt_candy_cane.sugarRush` in `config/treats.lua` |

**Hearthfire Cocoa**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Lasts | 20 s | 1 – 3600 | `Treats.yt_cocoa.duration` in `config/treats.lua` |
| Health per second | 3 hp | 1 – 100 | `Treats.yt_cocoa.perSecond` in `config/treats.lua` |

**Frostveil Elixir**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| See-through (255 = solid) | 110 | 20 – 255 | `Treats.yt_frostveil.alpha` in `config/treats.lua` |
| Lasts | 30 s | 1 – 3600 | `Treats.yt_frostveil.duration` in `config/treats.lua` |

**Gingerbread Runner**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Lasts | 60 s | 1 – 3600 | `Treats.yt_gingerbread.duration` in `config/treats.lua` |
| Sprint speed | 1.25 x | 1 – 1.49 | `Treats.yt_gingerbread.multiplier` in `config/treats.lua` |

**Peppermint Ward**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Ward lasts | 180 s | 0 – 3600 | `Treats.yt_peppermint.immunity` in `config/treats.lua` |

**Reindeer Tonic**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Lasts | 45 s | 1 – 3600 | `Treats.yt_reindeer.duration` in `config/treats.lua` |

**Starlight Cordial**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Lasts | 90 s | 1 – 3600 | `Treats.yt_starlight.duration` in `config/treats.lua` |
| Reveal radius | 400 m | 20 – 3000 | `Treats.yt_starlight.radius` in `config/treats.lua` |

**Spiced Wassail**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Armour | 25 | 0 – 100 | `Treats.yt_wassail.armor` in `config/treats.lua` |
| Heals | 60 hp | 0 – 500 | `Treats.yt_wassail.heal` in `config/treats.lua` |

**Mystery Gift**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Cheer per gift opened | 1 | 0 – 1000 | `MysteryGift.Cheer` in `config/treats.lua` |
| What can be inside<br><sub>One row is picked, heavier rows more often</sub> | 9 rows | loot list: one row is picked, heavier rows more often | `MysteryGift.Loot` in `config/treats.lua` |

## Snow Piles

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Snow piles are on | On | On / Off | `Snowballs.Enabled` in `config/snowballs.lua` |
| Packing time | 2000 ms | 300 – 20000 | `Snowballs.Time` in `config/snowballs.lua` |
| Snowballs per pick | 3 | 1 – 50 | `Snowballs.Amount` in `config/snowballs.lua` |
| Most a player can carry | 9 | 1 – 200 | `Snowballs.MaxCarry` in `config/snowballs.lua` |
| Wait between picks | 20 s | 0 – 3600 | `Snowballs.Cooldown` in `config/snowballs.lua` |
| Cheer per pick | 0 | 0 – 1000 | `Snowballs.Cheer` in `config/snowballs.lua` |
| Handed out as<br><sub>auto = an item on ox_inventory, a weapon elsewhere</sub> | `auto` | `auto` / `item` / `weapon` | `Snowballs.Give` in `config/snowballs.lua` |
| Reach | 2 m | 0.8 – 6 | `Snowballs.InteractDistance` in `config/snowballs.lua` |
| Snow pile model | `rkl_yule_snow_pile` | text | `Snowballs.Model` in `config/snowballs.lua` |
| Fallback model | `prop_prlg_snowpile` | text | `Snowballs.FallbackModel` in `config/snowballs.lua` |

## Yule Tree

| Setting | Starts at | Values | Config |
|---|---|---|---|
| The Great Yule Tree is on | On | On / Off | `Tree.Enabled` in `config/tree.lua` |
| Hanging time | 2200 ms | 300 – 20000 | `Tree.HangTime` in `config/tree.lua` |
| Ornaments hung in one go | 5 | 1 – 100 | `Tree.MaxPerHang` in `config/tree.lua` |
| Cheer per ornament | 1 | 0 – 1000 | `Tree.Cheer` in `config/tree.lua` |
| Ornaments needed to earn the stage gifts | 1 | 1 – 10000 | `Tree.MinDonated` in `config/tree.lua` |
| Reach | 5 m | 1 – 12 | `Tree.InteractDistance` in `config/tree.lua` |
| Fireworks when a stage is reached | On | On / Off | `Tree.Fireworks` in `config/tree.lua` |
| Map blip | On | On / Off | `Tree.Blip.Enabled` in `config/tree.lua` |

**Model and lights**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Tree model | `rkl_yule_tree` | text | `Tree.Model` in `config/tree.lua` |
| Fallback model | `prop_xmas_ext` | text | `Tree.FallbackModel` in `config/tree.lua` |
| Light height | 6.4 m | 1 – 40 | `Tree.Height` in `config/tree.lua` |
| Light radius at the bottom | 2.3 m | 0.3 – 15 | `Tree.Radius` in `config/tree.lua` |

**Stages**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Stages of the tree<br><sub>Everyone who helped earns the rewards of a stage</sub> | 4 rows | list of stages, each with its own rewards | `Tree.Stages` in `config/tree.lua` |

## Advent

| Setting | Starts at | Values | Config |
|---|---|---|---|
| The Advent Calendar is on | On | On / Off | `Advent.Enabled` in `config/advent.lua` |
| Door 1 opens: month | 12 | 1 – 12 | `Advent.Start.month` in `config/advent.lua` |
| Door 1 opens: day | 1 | 1 – 31 | `Advent.Start.day` in `config/advent.lua` |
| Number of doors | 25 | 1 – 31 | `Advent.Days` in `config/advent.lua` |
| Doors of past days can still be opened | On | On / Off | `Advent.CatchUp` in `config/advent.lua` |
| Cheer per door | 2 | 0 – 1000 | `Advent.Cheer` in `config/advent.lua` |

**Gifts**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Gift of a day that has none | 1 row | reward list (items and / or money) | `Advent.Default` in `config/advent.lua` |
| Gift of every day | 25 rows | one reward list per day | `Advent.Rewards` in `config/advent.lua` |

## The Long Night

| Setting | Starts at | Values | Config |
|---|---|---|---|
| The Long Night is on | On | On / Off | `LongNight.Enabled` in `config/night.lua` |
| Starts by itself at (server time)<br><sub>Empty = only by admins</sub> | 2 rows | list of times (hour : minute) | `LongNight.Schedule` in `config/night.lua` |
| Players online needed | 1 | 1 – 500 | `LongNight.MinPlayers` in `config/night.lua` |
| Warning before it starts | 120 s | 0 – 1800 | `LongNight.AnnounceSeconds` in `config/night.lua` |
| Time limit | 900 s | 60 – 7200 | `LongNight.TimeLimit` in `config/night.lua` |
| Counts as taking part: extra distance | 30 m | 0 – 300 | `LongNight.ParticipantRadius` in `config/night.lua` |

**The zone**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Weather inside | `BLIZZARD` | `none` / `XMAS` / `SNOWLIGHT` / `SNOW` / `BLIZZARD` / `FOGGY` / `OVERCAST` / `CLEAR` | `LongNight.Visuals.Weather` in `config/night.lua` |
| Screen tint (timecycle) | `hud_def_desat_cold` | text | `LongNight.Visuals.Timecycle` in `config/night.lua` |
| Tint strength | 0.45 | 0 – 1 | `LongNight.Visuals.TimecycleStrength` in `config/night.lua` |
| Ring of frost braziers | On | On / Off | `LongNight.Visuals.Braziers` in `config/night.lua` |
| Braziers | 10 | 0 – 40 | `LongNight.Visuals.BrazierCount` in `config/night.lua` |

**The Frostbitten**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Name | `Frostbitten` | text | `LongNight.Minions.Label` in `config/night.lua` |
| Models | 1 row | list of model names | `LongNight.Minions.Models` in `config/night.lua` |
| Health | 250 | 10 – 5000 | `LongNight.Minions.Health` in `config/night.lua` |
| See-through (255 = solid) | 190 | 40 – 255 | `LongNight.Minions.Alpha` in `config/night.lua` |
| Accuracy | 25 | 0 – 100 | `LongNight.Minions.Accuracy` in `config/night.lua` |
| Waves | 3 rows | list of waves | `LongNight.Waves` in `config/night.lua` |
| Pause between waves | 10 s | 0 – 600 | `LongNight.WaveDelay` in `config/night.lua` |
| Most alive at once | 14 | 1 – 60 | `LongNight.MaxAlive` in `config/night.lua` |

**The boss**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Name | `The Frost Beast` | text | `LongNight.Boss.Label` in `config/night.lua` |
| Model<br><sub>Any ped on your server can be the boss</sub> | `ig_orleans` | text | `LongNight.Boss.Model` in `config/night.lua` |
| Fallback model | `u_m_y_zombie_01` | text | `LongNight.Boss.FallbackModel` in `config/night.lua` |
| Weapon<br><sub>Empty = bare hands</sub> | (empty) | text | `LongNight.Boss.Weapon` in `config/night.lua` |
| Health<br><sub>GTA caps health at 8000</sub> | 4000 | 100 – 8000 | `LongNight.Boss.Health` in `config/night.lua` |
| Extra health per player | 1200 | 0 – 8000 | `LongNight.Boss.HealthPerPlayer` in `config/night.lua` |
| Frost Nova every | 18 s | 3 – 600 | `LongNight.Boss.Nova.interval` in `config/night.lua` |
| Frost Nova radius | 7 m | 1 – 60 | `LongNight.Boss.Nova.radius` in `config/night.lua` |
| Frost Nova damage | 15 | 0 – 200 | `LongNight.Boss.Nova.damage` in `config/night.lua` |
| Ice Prison every<br><sub>0 = off</sub> | 26 s | 0 – 600 | `LongNight.Boss.Freeze.interval` in `config/night.lua` |
| Ice Prison range | 35 m | 2 – 200 | `LongNight.Boss.Freeze.range` in `config/night.lua` |
| Ice Prison lasts | 3 s | 1 – 30 | `LongNight.Boss.Freeze.seconds` in `config/night.lua` |
| Frostbitten per summon | 4 | 0 – 20 | `LongNight.Boss.Summon.count` in `config/night.lua` |
| Summons at health<br><sub>0.66 = at 66 % health</sub> | 2 rows | list of numbers | `LongNight.Boss.Summon.atHealth` in `config/night.lua` |

**Rewards**

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Cheer per Frostbitten | 2 | 0 – 1000 | `LongNight.Rewards.Kill.cheer` in `config/night.lua` |
| Loot per Frostbitten | 1 row | loot list: every row has its own chance | `LongNight.Rewards.Kill.items` in `config/night.lua` |
| Cheer for the boss | 25 | 0 – 10000 | `LongNight.Rewards.Boss.cheer` in `config/night.lua` |
| Loot for the boss | 4 rows | loot list: every row has its own chance | `LongNight.Rewards.Boss.items` in `config/night.lua` |
| Money: account | `cash` | `cash` / `bank` | `LongNight.Rewards.Boss.money.account` in `config/night.lua` |
| Money: at least | 1500 | 0 – 1e+08 | `LongNight.Rewards.Boss.money.min` in `config/night.lua` |
| Money: at most | 3500 | 0 – 1e+08 | `LongNight.Rewards.Boss.money.max` in `config/night.lua` |

## Decorations

| Setting | Starts at | Values | Config |
|---|---|---|---|
| Seasonal decorations are on<br><sub>Decorations placed from the admin panel; they only stand while the season runs</sub> | On | On / Off | `Decor.Enabled` in `config/decor.lua` |
| Seen from | 140 m | 20 – 400 | `Decor.RenderDistance` in `config/decor.lua` |

