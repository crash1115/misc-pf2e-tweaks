This is a collection of miscellaneous tweaks for the Foundry VTT pf2e system. Features:

# Customize PC Sheet Tabs
[User-specific setting] [ Default OFF]

Lets you use text-based tabs on PC sheets instead of the default icon tabs. Customize the text for each tab. Causes some jank with the sheet tab visibility selector. Probably doesn't work great with UI overhaul mods.

<img height="600" alt="image" src="https://github.com/user-attachments/assets/5a891aeb-be3e-47c1-b4fd-68afd5738722" />

# Enable Bleed Reminders
[Global setting] [Default ON]

Whispers a message in chat reminding you to remove persistent bleed damage when an actor is healed to full health.

<img width="466" height="158" alt="image" src="https://github.com/user-attachments/assets/a2d9193c-59f9-4012-8d3d-eb5cabbbe898" />

# De-Select Tokens on Scene Load
[Global setting] [ Default OFF]

When enabled, a player loading into a scene will by default have no tokens selected, rather than all their tokens selected. (This is useful in something like Kingmaker, where players might have ownership of a party token and several armies, and having them all selected by default makes moving just one of them a pain.)

# Show Speed in PC Sheet Sidebar
[User-specific setting] [ Default OFF]
 
When enabled, displays speeds at the bottom of the sidebar on the PC sheet. Hovering each speed gives the breakdown of how it's calculated, same as on the main tab of the sheet.

<img width="352" height="265" alt="image" src="https://github.com/user-attachments/assets/535869a5-6636-40b1-aa23-8e121db72503" />

# Collapsible Spell Entries
[User-specific setting] [ Default OFF]
 
When enabled, adds a button to expand/collapse spell entries on PC sheets. Collapsed sections persist between sessions/browsers, on a per-user-per-actor basis. Works with entries in the Known Spells, Rituals, and Activations tabs, including entries that are generated from modules like PF2e Dailies or PF2e Item Activations.

<img height="600" alt="image" src="https://github.com/user-attachments/assets/0dcaab97-861d-4078-990e-5e87ff648105" />

# Collapsible Inventory Sections
[User-specific setting] [ Default OFF]
 
When enabled, adds a button to expand/collapse inventory sections on PC and Party sheets. Collapsed sections persist between sessions/browsers, on a per-user-per-actor basis.

<img width="774" height="800" alt="image" src="https://github.com/user-attachments/assets/1a7dcc11-ce84-4949-b7f4-310ad21d5000" />

# Tweak Token Conditions Panel
[User-specific setting] [ Default OFF]

Modifies the conditions panel on tokens to display the names of conditions alongside the icons, and sorts the statuses by column rather than row. Similar to the settings from Monk's Little Details; if you're using that to do the same thing, don't turn this on.

<img width="873" height="400" alt="image" src="https://github.com/user-attachments/assets/5e4f9a19-08c4-4f0d-be4a-c147005fcff2" />

# Show Conditions on Party Sheet
[User-specific setting] [ Default OFF]
 
When enabled, shows a list of conditions and effects for each party member on the Party Sheet's Overview tab. Hovering over an effect will display a tooltip with the effect's name, provided the user has at least Observer permissions of the actor the effect is on. Unidentified conditions and effects are only visible to the GM. Default mode (left image below) makes the icons slightly transparent to reduce visual clutter on the sheet. High Contrast mode (right image below) makes the icons fully opaque to help with visibility.

<img height="400" alt="image" src="https://github.com/user-attachments/assets/ed5457a0-4b84-453e-9d89-3b185aa8bdd2" /> <img height="400" alt="image" src="https://github.com/user-attachments/assets/17061e25-0ac5-4c7f-8d6c-e1497855f6c9" />

# Add Checkboxes to NPC Attacks
[User-specific setting] [ Default OFF]
 
When enabled, adds toggleable checkboxes to attack entries on NPC sheets. This can be used to keep track of which weapon is being held, which attack has been used, or for any other purpose. Toggled checkboxes persist between sessions/browsers on a per-user-per-sheet basis.

<img width="497" height="187" alt="image" src="https://github.com/user-attachments/assets/08946cb0-da82-468d-b243-3ff07688206d" />

# Always Post Ammunition Descriptions to Chat
[Global setting] [ Default OFF]
 
When enabled, ranged attacks made by Player Characters will post the ammunition's description to chat, provided the ammunition's item level is greater than 0. This setting requires the installation of libwrapper to function properly. This setting might conflict with PF2e Ranged Combat's Post Full Ammunition Description setting, so don't use both at the same time.

# Automatically Open Sidebar
[User-specific setting] [ Default OFF]
 
When enabled, the sidebar on the right will automatically open when you load into Foundry. While it technically uses a different method, this might conflict with PF2e HUD's Auto Expand on Load setting, so don't use both at the same time.

# Helpful Macros
If you run into any issues with collapsible spell entries, collapsible inventory sections, or npc attack checkboxes, you can run the following code in a script macro or the console to reset the module's saved data for the user who runs the macro:
```js
game.settings.set("misc-pf2e-tweaks", "collapsedSpellEntries", {});
```
```js
game.settings.set("misc-pf2e-tweaks", "collapsedInventorySections", {});
```
```js 
game.settings.set("misc-pf2e-tweaks", "checkedNpcAttacks", {})
```
