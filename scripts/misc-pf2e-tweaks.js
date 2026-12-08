import { registerSettings, MODULE_ID } from "./settings.js";
import { addSpeedsToSidebar } from "./features/sidebar-speeds.js";
import { handleCollapsibleSpellEntries, removeCollapsibleSpellEntriesForActor } from "./features/collapsible-spell-entries.js";
import { handleCollapsibleInventorySections, removeCollapsibleInventorySectionsForActor } from "./features/collapsible-inventory-sections.js";
import { addConditionsToPartySheet } from "./features/party-sheet-conditions.js";
import { handleBleedReminder } from "./features/bleed-reminder.js";
import { overrideTabs } from "./features/text-based-tabs.js";
import { tweakConditionsHud } from "./features/tweak-conditions-hud.js";
import { deselectTokens } from "./features/deselect-tokens.js";
import { handleNpcAttackCheckboxes, removeNpcAttackCheckboxesForActor, removeNpcAttackCheckboxesForScene, removeNpcAttackCheckboxesForToken } from "./features/npc-attack-checkboxes.js";
import { postAmmoToChat } from "./features/post-ammo.js";
import { openSidebar } from "./features/open-sidebar.js";

Hooks.on('init', () => {
    registerSettings();
})

Hooks.once("ready", () => {
    if(!game.modules.get('lib-wrapper')?.active) return;
    
    libWrapper.register(MODULE_ID, "game.pf2e.Check.roll", async function ( wrapped, ...args){
        if(game.settings.get(MODULE_ID, 'postAmmoToChat')){
            await postAmmoToChat(args[1]);
        }
        return wrapped(...args);
    }, "WRAPPER");
});

Hooks.on("ready", () => {
    if(game.settings.get(MODULE_ID, 'openSidebar')){
        openSidebar();
    };
});

Hooks.on('renderCharacterSheetPF2e', ( app, html, data ) => {
    if(game.settings.get(MODULE_ID, 'sidebarSpeed')){
        addSpeedsToSidebar(app, html, data);
    }

    if(game.settings.get(MODULE_ID, 'collapseSpellEntries')){
        handleCollapsibleSpellEntries(app, html, data);
    }

    if(game.settings.get(MODULE_ID, 'collapseInventorySections')){
        handleCollapsibleInventorySections(app, html, data);
    }

    if(game.settings.get(MODULE_ID, 'tabConfig')?.useTextTabs){
        overrideTabs(app, html, data);
    }
});

Hooks.on('renderPartySheetPF2e', ( app, html, data ) => {
    if(["contrast", "on"].includes(game.settings.get(MODULE_ID, 'partySheetConditions'))){
        addConditionsToPartySheet(app, html, data);
    }
    if(game.settings.get(MODULE_ID, 'collapseInventorySections')){
        handleCollapsibleInventorySections(app, html, data);
    }
});

Hooks.on('renderNPCSheetPF2e', ( app, html, data ) => {
    if(game.settings.get(MODULE_ID, 'npcAttackCheckboxes')){
        handleNpcAttackCheckboxes(app, html, data);
    }
});

Hooks.on('preUpdateActor', ( actor, changes, options, id) => {
    if(game.settings.get(MODULE_ID, 'bleedReminder')){
        handleBleedReminder(actor, changes);
    }
});

Hooks.on('deleteActor', ( actor, action, id ) => {
    removeNpcAttackCheckboxesForActor(actor.id);
    removeCollapsibleSpellEntriesForActor(actor.id);
    removeCollapsibleInventorySectionsForActor(actor.id);
});

Hooks.on('deleteToken', ( token, action, id ) => {
    removeNpcAttackCheckboxesForToken(token.id);
});

Hooks.on('deleteScene', ( scene, action, id ) => {
    removeNpcAttackCheckboxesForScene(scene.id);
});


Hooks.on("renderTokenHUD", (app, html, data, options) => {
    if(game.settings.get(MODULE_ID, 'tweakConditionsHud')){
        tweakConditionsHud(app, html, data, options);
    }
});

Hooks.on('canvasReady', (canvas) => {
    if(game.settings.get(MODULE_ID, 'deSelectTokens')){
        deselectTokens(canvas);
    }
});