import * as d from "./dicts/index.js"
import * as d_sc from "../skysc_src/dicts/index.js"


export default function dicts(obj) {
    main_dicts(obj);
    d_sc.inventory_dicts(obj);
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
        "Jill": 0x3A,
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
