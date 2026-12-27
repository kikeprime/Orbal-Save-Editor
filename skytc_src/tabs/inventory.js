export function create_inventory() {
    const skytcdiv = document.getElementById("skytcdiv");
    let pages = "";
    for (let i = 1; i <= 64; i++) {
        pages += `<option value=${i}>Page ${i}</option>`;
    }
    const inventory_options = Object.entries(skytc.inventory_dict)
        .map(([label, value]) => `\n\t<option value=${value}>${label}</option>`)
        .join("");
    const sepith = skytc.element_list
        .map((label, i) => `
        <label style="display: flex; align-items: center; gap: 10px">
            ${label}:
            <input
                type="number"
                name=${i}
                value=${skytc.sepith[i]}
                min=0
                max=999999
                step=1
            >
        </label>`)
        .join("");
    skytcdiv.innerHTML = `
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
                        value=${skytc.inventory[i] >>> 16}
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
            skytc.sepith[e.target.name] = e.target.value;
        e.target.value = skytc.sepith[e.target.name];
    });
}

function inventory_callbacks() {
    const inventory = document.getElementById("inventory");
    inventory.querySelectorAll("select").forEach(select => {
        select.value = skytc.inventory[select.name] & 0xFFFF;
    });
    Array.from(inventory.children).forEach(slot => {
        const select = slot.querySelector("select");
        const input = slot.querySelector("input");
        slot.addEventListener("change", () => {
            // I have no idea why addition doesn't work instead of or.
            if (input.validity.valid)
                skytc.inventory[select.name] = (input.value << 16) | select.value;
            else {
                const quantity = skytc.inventory[select.name] >>> 16;
                skytc.inventory[select.name] = (quantity << 16) | select.value;
            }
            input.value = skytc.inventory[select.name] >>> 16;
        });
    });
}
