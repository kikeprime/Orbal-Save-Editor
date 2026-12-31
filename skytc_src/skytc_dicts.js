import * as d from "./dicts/index.js"


export default function dicts(obj) {
    main_dicts(obj);
    d.inventory_dicts(obj);
    //d.recipe_dicts(obj);
    //d.fish_dicts(obj);
    //d.notebook_dicts(obj);
}

function main_dicts(obj) {
    obj.character_dict = {
        "Estelle": 0,
        "Joshua": 1,
        "Scherazard": 2,
        "Olivier": 3,
        "Kloe": 4,
        "Agate": 5,
        "Tita": 6,
        "Zin": 7,
        "Kevin": 8,
        "Anelace": 9,
        "Josette": 10,
        "Richard": 11,
        "Mueller": 12,
        "Julia": 13,
        "Ries": 14,
        "Renne": 15,
        "Deen": 16,
        "Rais": 17,
        "Rocco": 18,
        "Estelle (FC 1)": 0x13,
        "Estelle (FC 2)": 0x14,
        "Estelle (FC 3)": 0x15,
        "Kevin (Masked)": 0x17,
        "Scherazard (Young)": 0x18,
        "Scherazard (NPC)": 0x19,
        "Joshua (NPC)": 0x1A,
        "Olivier (NPC)": 0x1B,
        "Joshua (SC)": 0x1C,
        "Kloe (NPC)": 0x1D,
        "Estelle (FC 4)": 0x1E,
        "Joshua (FC)": 0x1F,
        "Cassius": 0x20,
        "Queen Alicia": 0x21,
        "Professor Russell": 0x22,
        "Loewe (FC)": 0x23,
        "Professor Alba": 0x24,
        "Nial": 0x25,
        "Dorothy": 0x26,
        "General Morgan": 0x27,
        "Don": 0x28,
        "Kyle": 0x29,
        "Duke Dunan": 0x2A,
        "Bleublanc": 0x2B,
        "Luciola": 0x2C,
        "Walter": 0x2D,
        "Renne (NPC)": 0x2E,
        "Mueller (NPC)": 0x2F,
        "Jill": 0x3A,
        "Antoine": 0x3B,
        "Tita (NPC)": 0x3C,
        "Agate (NPC)": 0x3D,
        "Kevin (NPC)": 0x41,
        "Philip": 0x42,
        "Estelle (Pajamas)": 0x43,
        "Estelle (Kid)": 0x44,
        "Josette (NPC)": 0x45,
        "Gilbert": 0x4C,
        "Mary": 0x4D,
        "Polly": 0x4E,
        "Tiny Ragnard": 0x4F,
        "Aina": 0x50,
        "Hans": 0x51,
        "None": 255,
    };
    obj.element_list = [
        "Earth",
        "Water",
        "Fire",
        "Wind",
        "Time",
        "Space",
        "Mirage",
    ];
}
