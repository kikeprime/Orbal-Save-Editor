# Orbal Save Editor Online
List of supported games:
- Trails in the Sky FC PSP
- Trails in the Sky FC Evolution
- Trails in the Sky SC PSP
- Trails in the Sky SC Evolution
- Trails in the Sky the 3rd PSP
- Trails in the Sky the 3rd Evolution

An online save editor for the Trails series also known as Kiseki series in the wider The Legend of Heroes / Eiyuu Densetsu series.

Hosted via GitHub Pages at: https://kikeprime.github.io/Orbal-Save-Editor

Currently focusing on the Trails in the Sky / Sora no Kiseki Trilogy because I just got into the series.

I'm playing Sky FC Evo but after inspecting PC and PSP Sky FC save files it turned out PC is radically different from PSP/Evo and Evo is just an extension of the PSP save file meaning I can support both.
Unlike my Kingdom Hearts Save Editor project here I started to discover every single field myself for Evolution which seemed to apply to PSP as well. Fortunately the PSP dictionary data is available in the RA Code Notes. The memory addresses though don't seem to line up with file offsets which is sad.

# Features
## Sky FC PSP & Evo features
- Support for both vanilla PSP and Evolution save files.
- Evolution to PSP Downgrade:
    1. Load an Evo save file in Sky FC Evo mode.
    2. Remove equipped Evo exlcusive quartzes and equipment because you can't remove them ingame.
    3. You can keep them in your inventory instead.
    4. While your Evo save is loaded change Select Game to Sky FC PSP.
    5. Click on Save.
    - Known Data Loss:
        - Message Log
        - Evo exclusive Combat Notebook statistics listed below.
- General:
    - Playtime: Hours, minutes, seconds
    - Difficulty
    - Party: 8 slots
    - Mira
- Characters:
    - Stats:
        - Level & EXP
        - HP & Max HP
        - EP & Max EP
        - CP & possible Max CP
        - STR & DEF
        - ATS & ADF
        - SPD & MOV
        - DEX & AGL
        - RNG
    - Equipment:
        - Weapon
        - Armor
        - Boots
        - Accessories
    - Orbment:
        - Equipped Quartzes
        - Slot Unlock State
        - Arts
    - Crafts:
        - Crafts: Craft, Unlock State, Price
        - S-Crafts
- Inventory:
    - Inventory Slots
    - Sepith
- Bracer Notebook:
    - Bracer Points (BP)
    - Quests:
        - State (Viewed, Accepted, Reported, Expired)
        - Displayed Bonus BP (Evo doesn't display it but PSP does)
        - Displayed Bonus Mira (modifies the displayed mira value)
        - Progress Flags (some of these are the Bonus BP flags; I labeled all I could for now)
- Combat Notebook:
    - Battles Fought
    - Battles Won
    - Battles Lost
    - Battles Retreated From
    - Evo exclusives:
        - Enemies Defeated
        - S-Breaks Triggered
        - Pre-emptive Attacks
        - Surprise Attacks
        - Battles Retreated From (a 2nd field)
        - Number of Retries
- Recipe Book:
    - Recipes learned
    - Evo exclusive stats:
        - Sit-Down Meals Made
        - To-Go Meals Made
- Evolution Message Log:
    - 1024 entries but ingame only 999 of them are displayed.
    - Name of the speaker
    - 2 Message IDs

## Sky SC PSP & Evo features
- Support for both vanilla PSP and Evolution save files.
- Evolution to PSP Downgrade:
    1. Load an Evo save file in Sky SC Evo mode.
    2. Remove equipped Evo exlcusive quartzes and equipment because you can't remove them ingame.
    3. You can keep them in your inventory instead.
    4. While your Evo save is loaded change Select Game to Sky SC PSP.
    5. Click on Save.
    - Known Data Loss:
        - Message Log
        - Evo exclusive Combat Notebook statistics listed below.
- General:
    - Playtime: Hours, minutes, seconds
    - Difficulty
    - Party: 8 slots
    - Mira
    - Casino Medals
- Characters:
    - Stats:
        - Level & EXP
        - HP & Max HP
        - EP & Max EP
        - CP & possible Max CP
        - STR & DEF
        - ATS & ADF
        - SPD & MOV
        - DEX & AGL
        - RNG
    - Equipment:
        - Weapon
        - Armor
        - Boots
        - Accessories
    - Orbment:
        - Equipped Quartzes
        - Slot Level
        - Arts
    - Crafts:
        - Crafts: Craft, Unlock State, Price
        - S-Crafts
- Inventory:
    - Inventory Slots
    - Sepith
- Bracer Notebook:
    - Bracer Points (BP)
    - Sky FC Carryover Quests:
        - State (Viewed, Accepted, Reported, Expired)
        - Displayed Bonus BP (Evo doesn't display it but PSP does)
        - Displayed Bonus Mira (modifies the displayed mira value)
        - Progress Flags (some of these are the Bonus BP flags; I labeled all I could for now)
- Combat Notebook:
    - Battles Fought
    - Battles Won
    - Battles Lost
    - Battles Retreated From
    - Number of Retries
    - Evo exclusives:
        - Enemies Defeated
        - S-Breaks Triggered
        - Pre-emptive Attacks
        - Surprise Attacks
        - Battles Retreated From (a 2nd field)
        - Number of Retries (a 2nd field)
- Recipe Book:
    - Recipes learned
    - Evo exclusive stats:
        - Sit-Down Meals Made
        - To-Go Meals Made
- Fishing Book:
    - Fish size records
    - Spots the fish was caught recently. Ingame only 5 out of 16 slots are displayed.
    - Fish caught counters for each spot.
    - Baits Used
- Evolution Message Log:
    - 2048 entries but ingame only 2000 of them are displayed.
    - Name of the speaker
    - 2 Message IDs

## Sky the 3rd PSP & Evo features
- Support for both vanilla PSP and Evolution save files.
- Evolution to PSP Downgrade: Assume the same as for Sky FC & SC Evo. Yes, I tested and it works with this game too.
- Please understand that mostly only the offsets are known while the ID to name mappings aren't so even though the GUI exists, it can be useless due to this.
- For the code I reused lots of Sky SC code so there can be commented out not Sky the 3rd accurate stuff. So the Sky the 3rd PSP/Evo support is very experimental.
- General:
    - Playtime: Hours, minutes, seconds
    - Difficulty
    - Party: 16 slots
    - Mira & Backup Mira
- Characters:
    - Stats:
        - Level & EXP
        - HP & Max HP
        - EP & Max EP
        - CP & possible Max CP
        - STR & DEF
        - ATS & ADF
        - SPD & MOV
        - DEX & AGL
        - RNG
    - Equipment: Aside from Practice Weapon practically nothing is mapped. Currently uses the Sky SC dicts. The GUI code would be the exact same.
        - Weapon
        - Armor
        - Boots
        - Accessories
    - Orbment:
        - Equipped Quartzes
        - Slot Level
        - Arts (currently uses the Sky SC dicts but unlike items these are much more compatible)
    - Crafts: Again Sky SC dicts.
        - Crafts: Craft, Unlock State, Price
        - S-Crafts
- Inventory:
    - Inventory Slots & Backup Inventory Slots: Again Sky SC dicts.
    - Sepith & Backup Sepith
- Combat Notebook:
    - Battles Fought
    - Battles Won
    - Battles Lost
    - Battles Retreated From
    - Number of Retries
    - Evo exclusives:
        - Enemies Defeated
        - S-Breaks Triggered
        - Pre-emptive Attacks
        - Surprise Attacks
- Recipe Book:
    - Evo exclusive stats:
        - Sit-Down Meals Made
        - To-Go Meals Made
- Evolution Message Log:
    - 2048 entries but ingame only 2000 of them are displayed.
    - Name of the speaker
    - 2 Message IDs

## Zero features
### Conversion
Even though I haven't even play through Sky SC Evo as of writing, I researched version differences for both main saves and system saves of Trails from Zero.
I specifically researched PSP, Evo and PH3 PC with both my own and downloaded saves while I also checked out downloaded PS4 USA Kai and Geofront PC saves.

PSP and Evo are directly compatible with each other for both main saves and the system save. PH3 PC uses the Geofront PC main save format which appends 4 bytes to the beginning of the PSP/Evo format.
However, Geofront uses its own system save format which I won't ever support.
PS4 USA Kai uses a larger main save which again is outside of Orbal's scope due to not having a PS4 myself.
The PS4 USA Kai system save has the vanilla format.

As of writing I mapped some of the non-Geofront system save (it's just 80 bytes and the last 8 is the checksum so 72 possibly meaningful bytes which is insanely small compared to main saves) so for Zero expect at least partial system save support since day 1.
I already decided that there will be 2 Zero dropdown option for Select Game namely Zero PSP/Evo and Zero PC. The loaded save file is converted to PC by appending four zero bytes if Zero PSP/Evo is chosen while the output format is also decided by which option is selected.

PC output format will be uncompressed because PH3 accepts them and this makes it POSSIBLY Geofront compatible.

GEOFRONT ZERO SUPPORT IS NOT GUARANTEED!

PSP and Evo are assumed to be the same as PH3 PC with Inevitable Zero + More Portraits in Zero mods unless proven otherwise which I'll almost never check this kind of thing myself so PH3 PC with Inevitable Zero is the primary target.

I checked a downloaded Zero Evo save file with Evo exclusive quests and confirmed Inevitable Zero accurately saves the Detective Notebook entries. I couldn't thoroughly check the quests themselves.

### Features
Offsets are based on the PC format.
- System Save:
    - Coming Soon
- Main Save:
    - Coming Soon

# Documentation
For now, `skyfc_src/skyfc.js`, `skysc_src/skysc.js` and `skytc_src/skytc.js` double as save file documentations for the respective games. It's another long term goal to create user-friendly documentations.

# Known issues
- It's heavily work in progress so expect issues.
- There are placeholder tabs that won't show anything. This isn't a bug, they just aren't implemented yet.
- I should have already said this but the item IDs aren't fully mapped for any of the 3 games so there most likely be valueless dropdowns. If you don't want to lose your stuff don't edit those. This affects anything that the inventory can hold and arts. The arts lists get fixed by changing the character's quartzes ingame so don't worry about changing them. Anything else affected can get lost forever.

# Special thanks
- unknowndatax: Ys VIII Save Editor for the Yamaneko Engine checksum algorithm
- This project wouldn't have come to light if I wasn't working on KHSE and KHSE Online so I include the KH thanks here
- Xeeynamo: [Kingdom Save Editor](https://github.com/Xeeynamo/KingdomSaveEditor) the main inspiration of the KHSE project
- [Game Tools Collection](https://github.com/RyudoSynbios/game-tools-collection/blob/master/src/lib/templates/kingdom-hearts-ps2) for an [online PS2 KH1 save editor](https://game-tools-collection.com/kingdom-hearts-ps2/save-editor) that provided lots of used info
- GICU for providing various [KH1 flags](https://github.com/gaithern/KH1FM-RANDOMIZER/blob/36569375fa6f12074e02f6a2b9b09175e76a53cf/Static%20Files/scripts/1fmRandoSendAPLocations.lua) like the treasure chests and other helps
- dedede123 & fungualtissue1230 for the PowerShell script to decrypt and encrypt the KH3 PC save files
- The OpenKH community for various helps including modding the KH games
- The RetroAchievements community for the Code Notes and the fun sets and not just the KH ones
- The [Kiseki Wiki](https://kiseki.fandom.com) for both being helpful with my runs and so I don't have type the quest progress flag labels myself.
