export function create_inventory() {
    const skyfcdiv = document.getElementById("skyfcdiv");
    let pages = "";
    for (let i = 1; i <= 64; i++) {
        pages += `<option value=${i}>Page ${i}</option>`;
    }
    const inventory_options = Object.entries(skyfc.inventory_dict)
        .map(([label, value]) => `\n\t<option value=${value}>${label}</option>`)
        .join("");
    const sepith = skyfc.element_list
        .map((label, i) => `
        <label style="display: flex; align-items: center; gap: 10px">
            ${label}:
            <input
                type="number"
                name=${i}
                value=${skyfc.sepith[i]}
                min=0
                max=999999
                step=1
            >
        </label>`)
        .join("");
    skyfcdiv.innerHTML = `
    <select id="inventory_tabs">
        ${pages}
    </select>
    <div style="display: flex; gap: 50px">
        <div id="inventory" style="-webkit-text-size-adjust: 100%; text-size-adjust: 100%;"></div>
        <div id="sepith">
            <h3>Sepith:</h3>
            ${sepith}
        </div>
    </div>`;
    const inventory_tabs = document.getElementById("inventory_tabs");
    function tab_sel() {
        const inventory = document.getElementById("inventory");
        inventory.innerHTML = "";
        for (let i = (inventory_tabs.value - 1) * 16; i < inventory_tabs.value * 16; i++) {
            inventory.innerHTML += `
            <div>
                <h3>Slot ${i+1}:</h3>
                <div style="display: flex; align-items: center; gap: 20px">
                    <select name=${i}>${inventory_options}</select>
                    <input
                        type="number"
                        name=${i}
                        value=${skyfc.inventory[i] >>> 16}
                        min=0
                        max=99
                        step=1
                    >
                </div>
            </div>`;
        }
        inventory_callbacks();
    }
    inventory_tabs.addEventListener("change", tab_sel);
    sepith_callbacks();
    tab_sel();
}

function sepith_callbacks() {
    const sepith = document.getElementById("sepith");
    sepith.addEventListener("change", (e) => {
        if (e.target.validity.valid)
            skyfc.sepith[e.target.name] = e.target.value;
        e.target.value = skyfc.sepith[e.target.name];
    });
}

function inventory_callbacks() {
    const inventory = document.getElementById("inventory");
    inventory.querySelectorAll("select").forEach(select => {
        select.value = skyfc.inventory[select.name] & 0xFFFF;
    });
    Array.from(inventory.children).forEach(slot => {
        const select = slot.querySelector("select");
        const input = slot.querySelector("input");
        slot.addEventListener("change", () => {
            // I have no idea why addition doesn't work instead of or.
            if (input.validity.valid)
                skyfc.inventory[select.name] = (input.value << 16) | select.value;
            else {
                const quantity = skyfc.inventory[select.name] >>> 16;
                skyfc.inventory[select.name] = (quantity << 16) | select.value;
            }
            input.value = skyfc.inventory[select.name] >>> 16;
        });
    });
}
