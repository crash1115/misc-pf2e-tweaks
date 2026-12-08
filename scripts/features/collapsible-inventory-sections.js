import { MODULE_ID } from "../settings.js";

const INVENTORY_SECTIONS = [
    {id:"weapons", label:"Weapons & Shields", itemTypes:"weapon,shield"},
    {id:"armor", label:"Armor", itemTypes:"armor"},
    {id:"equipment", label:"Equipment", itemTypes:"equipment"},
    {id:"consumables", label:"Consumables", itemTypes:"consumable"},
    {id:"ammo", label:"Ammunition", itemTypes:"ammo"},
    {id:"treasure", label:"Treasure", itemTypes:"treasure"},
    {id:"containers", label:"Containers", itemTypes:"backpack"},
];

export async function handleCollapsibleInventorySections(app, html, data){
    INVENTORY_SECTIONS.forEach(async section => {
        // Grab the relevant HTML elements
        const headerElement = Array.from(document.querySelectorAll('h3.item-name')).filter(el => el.textContent === `${section.label}`)[0];
        const listElement = html[0].querySelectorAll(`[data-item-types='${section.itemTypes}']`)[0];
        
        // Add the toggle button
        const customData = {};
        const toggle = await foundry.applications.handlebars.renderTemplate('modules/misc-pf2e-tweaks/templates/spell-entry-toggle.hbs', customData);
        headerElement.insertAdjacentHTML('afterbegin', toggle);

        // Add the event listener to the button
        const btn = headerElement.querySelector('a.misc-pf2e-tweaks-toggle');
        btn.addEventListener("click", async ev => {
            await toggleSection(data.actor._id, section.id);
        }); 

        // Hide the entry if it's collapsed
        const settingData = game.settings.get(MODULE_ID, 'collapsedInventorySections');
        const toCollapse = settingData[data.actor._id] || [];
        if(toCollapse.includes(section.id)){
            headerElement.classList.add("misc-pf2e-tweaks-collapsed");
            listElement.classList.add("misc-pf2e-tweaks-collapsed");
        }
    });
}

async function toggleSection(actorId, sectionId){
    let collapsedSections = foundry.utils.deepClone(game.settings.get(MODULE_ID, 'collapsedInventorySections'));
    const actors = Object.keys(collapsedSections);
    // Check if the sheet's actor already has an entry in the setting data
    if(actors.includes(actorId)){
        // It it does, then we add or remove the section id as required
        if(collapsedSections[actorId].includes(sectionId)){     
            collapsedSections[actorId] = collapsedSections[actorId].filter( e => e !== sectionId);
        } else {
            collapsedSections[actorId].push(sectionId)
        }
    } else {
        // If it doesn't, then we add a new key for the actor, and set the value to an array containing the sectionId
        collapsedSections[actorId] = [sectionId];
    }
    await game.settings.set(MODULE_ID,'collapsedInventorySections',collapsedSections);
    await game.actors.get(actorId).sheet._render(true);
}

export async function removeCollapsibleInventorySectionsForActor(id){
    let collapsedSections = foundry.utils.deepClone(game.settings.get(MODULE_ID, 'collapsedInventorySections'));
    const keys = Object.keys(collapsedSections);
    keys.forEach( key => {
        if(key === id){ 
            delete collapsedSections[key];
        }
    });
    await game.settings.set(MODULE_ID, 'collapsedInventorySections', collapsedSections);
}