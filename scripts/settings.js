export const MODULE_ID = 'misc-pf2e-tweaks';

const DEFAULT_TEXT_TAB_LABELS = {
    character: "CHAR",
    actions: "ACT",
    inventory: "INV",
    spellcasting: "SPELL",
    crafting: "CRAFT",
    proficiencies: "PROF",
    feats: "FEAT",
    effects: "EFFECT",
    biography: "BIO",
    pfs: "PFS"
}

const DEFAULT_TAB_CONFIG = {
    useTextTabs: false,
    tabLabels: DEFAULT_TEXT_TAB_LABELS
}

const DEFAULT_COLLAPSED_SPELL_ENTRIES = {};
const DEFAULT_COLLAPSED_INVENTORY_SECTIONS = {};
/* {
    "actorId": ["collapsed", "section", "ids", "go", "here"],
    "another": ["even", "more", "sections", "here"]
} */

const DEFAULT_CHECKED_NPC_ATTACKS = {};
/* {
    "sheetId": ["ids", "go", "here"],
    "another": ["even", "more", "here"]
} */

export function registerSettings() {

    game.settings.register(MODULE_ID, 'bleedReminder', {
        name: "Enable Bleed Reminders",
        hint: "Whispers a message in chat reminding you to remove persistent bleed damage when an actor is healed to full health.",
        scope: 'world',
        default: true,
        type: Boolean,
        config: true
    });

    game.settings.register(MODULE_ID, 'deSelectTokens', {
        name: "De-Select Tokens on Scene Load",
        hint: "When enabled, a player loading into a scene will by default have no tokens selected, rather than all their tokens selected. (This is useful in something like Kingmaker, where players might have ownership of a party token and several armies, and having them all selected by default makes moving just one of them a pain.)",
        scope: 'world',
        default: false,
        type: Boolean,
        config: true
    });

    game.settings.register(MODULE_ID, 'sidebarSpeed', {
        name: "Show Speed in PC Sheet Sidebar",
        hint: "When enabled, will display speed in the sidebar of the PC sheets. This is a user-specific setting; changing it only changes it for you.",
        scope: 'user',
        default: false,
        type: Boolean,
        config: true
    });

    game.settings.register(MODULE_ID, 'collapseSpellEntries', {
        name: "Collapsible Spell Entries",
        hint: "When enabled, adds a button to expand/collapse spell entries on PC sheets.",
        scope: 'user',
        default: false,
        type: Boolean,
        config: true
    });

    game.settings.register(MODULE_ID, 'collapseInventorySections', {
        name: "Collapsible Inventory Sections",
        hint: "When enabled, adds a button to expand/collapse inventory sections on PC and Party sheets.",
        scope: 'user',
        default: false,
        type: Boolean,
        config: true
    });

    game.settings.register(MODULE_ID, 'tweakConditionsHud', {
        name: "Tweak Token Conditions Panel",
        hint: "When enabled, the conditions panel on tokens will be altered to display text with the icons, and sort the statuses by column rather than row. Don't turn this on if you have Monk's Little Details doing a similar thing.",
        scope: 'user',
        default: false,
        type: Boolean,
        config: true
    });

    game.settings.register(MODULE_ID, 'partySheetConditions', {
        name: "Show Conditions on Party Sheet",
        hint: "When enabled, shows a list of conditions and effects for each party member on the Party Sheet's Overview tab. It doesn't show any unidentified conditions or effects unless viewing as GM. Default mode makes the icons slightly transparent to reduce visual clutter on the sheet. High Contrast mode makes the icons fully opaque to help with visibility.",
        scope: 'user',
        default: "disabled",
        type: String,
        choices: {
            off: "Off",
            on: "On (Default)",
            contrast: "On (High Contrast)",
        },
        config: true
    });

    game.settings.registerMenu(MODULE_ID, "tabsConfigEditor", {
        name: "Customize PC Sheet Tabs",
        label: "Customize Tabs",
        hint: "Choose to use text instead of icons for PC sheet tabs.",
        icon: "fas fa-wrench",
        type: TabCustomizer,
        restricted: false
    });

    game.settings.register(MODULE_ID, 'tabConfig', {
        scope: 'user',
        config: false,
        type: Object,
        default: DEFAULT_TAB_CONFIG
    }); 

    game.settings.register(MODULE_ID, 'collapsedSpellEntries', {
        scope: 'user',
        config: false,
        type: Object,
        default: DEFAULT_COLLAPSED_SPELL_ENTRIES
    });

    game.settings.register(MODULE_ID, 'collapsedInventorySections', {
        scope: 'user',
        config: false,
        type: Object,
        default: DEFAULT_COLLAPSED_INVENTORY_SECTIONS
    }); 

    game.settings.register(MODULE_ID, 'npcAttackCheckboxes', {
        name: "Add Checkboxes to NPC Attacks",
        hint: "When enabled, adds toggleable checkboxes to attack entries on NPC sheets. This can be used to keep track of which weapon is being held, which attack has been used, or any other purpose.",
        scope: 'user',
        default: false,
        type: Boolean,
        config: true
    });

    game.settings.register(MODULE_ID, 'checkedNpcAttacks', {
        scope: 'user',
        config: false,
        type: Object,
        default: DEFAULT_CHECKED_NPC_ATTACKS
    });

    game.settings.register(MODULE_ID, 'postAmmoToChat', {
        name: "Always Post Ammunition Descriptions to Chat",
        hint: "When enabled, ranged attacks using specialty ammunition will post the ammo's description to chat. Only works for PCs. Requires libwrapper.",
        scope: 'world',
        default: false,
        type: Boolean,
        config: true
    });

    game.settings.register(MODULE_ID, 'openSidebar', {
        name: "Automatically Open Sidebar",
        hint: "When enabled, the sidebar on the right automatically opens when you load into Foundry. Might conflict with PF2e HUD's Auto Expand on Load setting.",
        scope: 'user',
        default: false,
        type: Boolean,
        config: true
    });
}

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api
class TabCustomizer extends HandlebarsApplicationMixin(ApplicationV2) {

    constructor(data, options) {
        super(options);
        this.tabConfig = game.settings.get(MODULE_ID, 'tabConfig')
    }

    static DEFAULT_OPTIONS = {
        tag: "form",
        classes: ["misc-pf2e-tweaks"],
        id: "misc-pf2e-tweaks-tab-customizer",
        form: {
            handler: TabCustomizer.myFormHandler,
            submitOnChange: false,
            closeOnSubmit: true
        },
        window: {
            contentClasses: ["standard-form"],
            resizable: true,
            title: "Misc PF2e Tweaks - Customize Tabs",
        },
        actions: {
            reset: TabCustomizer.resetLabels
        },
        position: {
            width: 480
        }
    }

    static PARTS = {
        form: {
            template: "modules/misc-pf2e-tweaks/templates/tab-customizer.hbs"
        }
    }

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        context.tabConfig = this.tabConfig;
        return context;
    }

    static async myFormHandler(event, form, formData) {
        let newConfig = {
            useTextTabs: formData.object.useTextTabs,
            tabLabels: {
                character: formData.object.character,
                actions: formData.object.actions,
                inventory: formData.object.inventory,
                spellcasting: formData.object.spellcasting,
                crafting: formData.object.crafting,
                proficiencies: formData.object.proficiencies,
                feats: formData.object.feats,
                effects: formData.object.effects,
                biography: formData.object.biography,
                pfs: formData.object.pfs
            }
        }
        await game.settings.set(MODULE_ID, 'tabConfig', newConfig);
        ui.notifications.notify("Tab settings updated. Close and reopen any character sheets for changes to take effect.")
    }

    static async resetLabels(){
        const newConfig = foundry.utils.deepClone(this.tabConfig);
        newConfig.tabLabels = DEFAULT_TEXT_TAB_LABELS;
        this.tabConfig = newConfig;
        this.render();
    }
}