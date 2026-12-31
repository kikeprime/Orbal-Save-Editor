import * as dt from "../skyfc_src/datatypes.js"
import dicts from "./skytc_dicts.js"
import * as h from "./skytc_helper.js"
import * as tabs from "./tabs/index.js"
import yamaneko_checksum from "../skyfc_src/yamaneko_checksum.js"

export default class SkyTC {
    constructor(file, evo) {
        this.file = file;
        this.evo = evo;
        this.sysfile = null;
        dicts(this);
        this.loaded = this._load();
    }
    
    async _load() {
        const buffer = await this.file.arrayBuffer();
        this.buffer = new Uint8Array(buffer);
        this.data = new DataView(buffer);
        this.parse_data();
    }
    
    async load_sys(file) {
        this.sysfile = file;
        const buffer = await this.sysfile.arrayBuffer();
        this.sysbuffer = new Uint8Array(buffer);
        this.sysdata = new DataView(buffer);
    }
    
    parse_data() {
        this.estelle = new h.SkyTCCharacter("Estelle Bright", 0xF0, this.data);
        this.joshua = new h.SkyTCCharacter("Joshua Bright", 0xF0+0x3C, this.data);
        this.scherazard = new h.SkyTCCharacter("Scherazard Harvey", 0xF0+2*0x3C, this.data);
        this.olivier = new h.SkyTCCharacter("Olivier Lenheim", 0xF0+3*0x3C, this.data);
        this.kloe = new h.SkyTCCharacter("Kloe Rinz", 0xF0+4*0x3C, this.data);
        this.agate = new h.SkyTCCharacter("Agate Crossner", 0xF0+5*0x3C, this.data);
        this.tita = new h.SkyTCCharacter("Tita Russell", 0xF0+6*0x3C, this.data);
        this.zin = new h.SkyTCCharacter("Zin Vathek", 0xF0+7*0x3C, this.data);
        this.kevin = new h.SkyTCCharacter("Kevin Graham", 0xF0+8*0x3C, this.data);
        this.anelace = new h.SkyTCCharacter("Anelace Elfead", 0xF0+9*0x3C, this.data);
        this.josette = new h.SkyTCCharacter("Josette Capua", 0xF0+10*0x3C, this.data);
        this.richard = new h.SkyTCCharacter("Alan Richard", 0xF0+11*0x3C, this.data);
        this.mueller = new h.SkyTCCharacter("Mueller Vander", 0xF0+12*0x3C, this.data);
        this.julia = new h.SkyTCCharacter("Julia Schwarz", 0xF0+13*0x3C, this.data);
        this.ries = new h.SkyTCCharacter("Ries Argent", 0xF0+14*0x3C, this.data);
        this.renne = new h.SkyTCCharacter("Renne", 0xF0+15*0x3C, this.data);
        this.deen = new h.SkyTCCharacter("Deen", 0xF0+16*0x3C, this.data);
        this.rais = new h.SkyTCCharacter("Rais", 0xF0+17*0x3C, this.data);
        this.rocco = new h.SkyTCCharacter("Rocco", 0xF0+18*0x3C, this.data);
        this.characters = [
            this.estelle, this.joshua,
            this.scherazard, this.olivier,
            this.kloe, this.agate,
            this.tita, this.zin,
            this.kevin, this.anelace,
            this.josette, this.richard,
            this.mueller, this.julia,
            this.ries, this.renne,
            this.deen, this.rais, this.rocco,
        ];
        // Like with Sky FC & SC there is 1024 slots of space.
        this.inventory = dt.Array(dt.U32, 1024, 0x3B70, this.data);
        
        this.party = dt.Array(dt.U32, 16, 0x1B804, this.data); // Yes, 16 slots.
        this.mira = new dt.U32(0x1B84C, this.data);
        // this.bp = new dt.U32(0x1B850, this.data);
        this.sepith = dt.Array(dt.U32, 7, 0x1B854, this.data);
        this.playtime = new dt.U32(0x1B890, this.data);
        
        //this.recipes = dt.Array(dt.U8, 10, 0x1C1B7, this.data); // Not yet known for this game.
        
        this.difficulty = new dt.U8(0x20DCD, this.data);
        
        this.battles_fought = new dt.U16(0x20FDC, this.data);
        this.battles_lost = new dt.U16(0x20FDE, this.data);
        this.battles_won = new dt.U16(0x20FE0, this.data);
        this.battles_retreated = new dt.U16(0x20FE4, this.data);
        this.retries = new dt.U16(0x20FE6, this.data);
        // These had my Sky SC Evo clear save values that I used to create my save.
        // Yes, same as Sky SC Evo with Sky FC Evo clear save values.
        this.battles_fought_sc = new dt.U16(0x20FE8, this.data);
        this.battles_lost_sc = new dt.U16(0x20FEA, this.data);
        this.battles_won_sc = new dt.U16(0x20FEC, this.data);
        this.battles_retreated_sc = new dt.U16(0x20FF0, this.data);
        this.retries_sc = new dt.U16(0x20FF2, this.data);
        this.inventory_backup = dt.Array(dt.U32, 1024, 0x20FF4, this.data);
        
        this.mira_backup = new dt.U32(0x22E54, this.data);
        this.sepith_backup = dt.Array(dt.U32, 7, 0x22E60, this.data);
        
        /* // Not yet known for this game.
        this.fishing_book = []; // There are ?? kinds of fish.
        Object.entries(this.fish_dict).forEach(([fish, i]) => {
            this.fishing_book.push(new h.SkyTCFish(fish, 0x21BC8+i*0x7E, this.data));
        });
        */
        
        // this.medals = new dt.U32(0x22A8C, this.data); // Not yet known for this game.
        
        // Evolution stuff
        // Starts at 0x2B21C
        if (this.evo) {
            this.message_log = []; // Sky FC has 1024 slots this is the double of that.
            for (let i = 0; i < 2048; i++) {
                this.message_log.push(new h.SkyTCMessageLog(0x2B260+i*0x28, this.data, this.buffer));
            }
            this.sitdown_meals = new dt.U32(0x3F26C, this.data);
            this.togo_meals = new dt.U32(0x3F270, this.data);
            this.retries_evo = new dt.U32(0x3F274, this.data); // duplicate field?
            this.sbreaks = new dt.U32(0x3F278, this.data);
            this.preemptive_attacks = new dt.U32(0x3F27C, this.data);
            this.enemies_defeated = new dt.U32(0x3F280, this.data);
            this.surprise_attacks = new dt.U32(0x3F284, this.data);
            this.battles_retreated_evo = new dt.U32(0x3F286, this.data); // duplicate field?
        }
    }

    save(evo) {
        let data = this.data;
        let buffer = this.buffer;
        if (this.evo && !evo) {
            buffer = this.buffer.slice(0, 0x2B224);
            data = new DataView(buffer.buffer);
        }
        yamaneko_checksum(data);
        return new Blob([buffer], { type: "application/octet-stream" });
    }
    
    syssave() {
        return new Blob([this.sysbuffer], { type: "application/octet-stream" });
    }
    
    menu() {
        const app = document.getElementById("app");
        const evo_downgrade = !this.evo ? "" : `
        <details>
            <summary><h3>Evolution to PSP Downgrade</h3></summary>
            <label>Change the Select Game to Sky the 3rd PSP before clicking on Save!</label>
            <label>See the README in the source repo for more details!</label>
        </details>`;
        const tabs_skytc_html = `
        <div>
            <h2>Sky the 3rd Tabs:</h2>
            <select id="tabs_skytc">
                <option value="General">General</option>
                <option value="Characters">Characters</option>
                <option value="Inventory">Inventory</option>
                <option value="Gralsritter Notebook">Gralsritter Notebook</option>
                <option value="Combat Notebook">Combat Notebook</option>
                <option value="Monster Guide">Monster Guide</option>
                <option value="Recipe Book">Recipe Book</option>
                <option value="Fishing Book">Fishing Book</option>
                ${this.evo ? `<option value="Message Log">Message Log</option>` : ""}
                <option value="Config">Config</option>
                <option value="Misc">Misc</option>
            </select>
        </div>`;
        app.innerHTML = `${evo_downgrade}${tabs_skytc_html}<div id="skytcdiv"></div>`;
        const tabs_skytc = document.getElementById("tabs_skytc");
        const skytcdiv = document.getElementById("skytcdiv");
        tabs.create_general();
        tabs_skytc.addEventListener("change", () => {
            switch (tabs_skytc.value) {
                case "General": {
                    tabs.create_general();
                    break;
                }
                case "Characters": {
                    tabs.create_characters();
                    break;
                }
                case "Inventory": {
                    tabs.create_inventory();
                    break;
                }
                /*
                case "Gralsritter Notebook": {
                    tabs.create_notebook();
                    break;
                }
                */
                case "Combat Notebook": {
                    tabs.create_combat_notebook();
                    break;
                }
                /*
                case "Monster Guide": {
                    tabs.create_bestiary();
                    break;
                }
                */
                case "Recipe Book": {
                    tabs.create_recipe_book();
                    break;
                }
                /*
                case "Fishing Book": {
                    tabs.create_fishing_book();
                    break;
                }
                */
                case "Message Log": {
                    tabs.create_log();
                    break;
                }
                /*
                case "Config": {
                    tabs.create_config();
                    break;
                }
                case "Misc": {
                    tabs.create_misc();
                    break;
                }
                */
                default: {
                    skytcdiv.innerHTML = "";
                    break;
                }
            }
        });
    }
    
    get_playtime(fps = 1) {
        return [
            Math.floor(Math.floor(this.playtime.value / fps) / 3600),
            Math.floor((Math.floor(this.playtime.value / fps) % 3600) / 60),
            (Math.floor(this.playtime.value / fps) % 3600) % 60,
            this.playtime.value % fps,
            Math.floor((this.playtime.value % fps * 100) / 60),
        ];
    }
    
    set_playtime(hours, minutes, seconds, fraction, fps = 1) {
        this.playtime.value = (hours * 3600 + minutes * 60 + seconds) * fps + fraction;
    }
    
    toString() {
        return `SkyTC(
    Evolution: ${this.evo},
    Playtime: ${this.get_playtime()},
    Difficulty: ${["Normal", "Hard", "Nightmare", "Easy"][this.difficulty.value]},
    ${String(this.estelle).split("\n").join("\n    ")},
    ${String(this.joshua).split("\n").join("\n    ")},
    ${String(this.kevin).split("\n").join("\n    ")},
    ${String(this.ries).split("\n").join("\n    ")},
)`;
    }
}
