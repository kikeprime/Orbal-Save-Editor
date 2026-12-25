import * as d from "./dicts/index.js"
import * as d_fc from "../skyfc_src/dicts/index.js"


export default function dicts(obj) {
    main_dicts(obj);
    d.inventory_dicts(obj);
    d.recipe_dicts(obj);
    d.fish_dicts(obj);
    d.notebook_dicts(obj);
    d_fc.notebook_dicts(obj);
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
        "Mueller": 11,
        "Kanone": 12,
        "Kurt": 13,
        "Julia": 14,
        "Dorothy": 38,
        "Renne": 46,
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
