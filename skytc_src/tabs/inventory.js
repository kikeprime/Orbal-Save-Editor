export function create_inventory() {
    const skytcdiv = document.getElementById("skytcdiv");
    let pages = "";
    for (let i = 1; i <= 128; i++) {
        const j = i <= 64 ? i : i - 64;
        pages += `<option value=${i}>${i <= 64 ? "" : "Backup "}Page ${j}</option>`;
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
    const sepith_backup = skytc.element_list
        .map((label, i) => `
        <label style="display: flex; align-items: center; gap: 10px">
            ${label}:
            <input
                type="number"
                name=${i}
                value=${skytc.sepith_backup[i]}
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
        <div id="sepith_backup">
            <h3>Backup Sepith:</h3>
            ${sepith_backup}
        </div>
    </div>`;
    const inventory_tabs = document.getElementById("inventory_tabs");
    function tab_sel() {
        const inventory = document.getElementById("inventory");
        inventory.innerHTML = "";
        for (let i = (inventory_tabs.value - 1) * 16; i < inventory_tabs.value * 16; i++) {
            const j = i < 1024 ? i : i - 1024;
            inventory.innerHTML += `
            <div>
                <h3>${i < 1024 ? "" : "Backup "}Slot ${j+1}:</h3>
                <div style="display: flex; align-items: center; gap: 20px">
                    <select name=${i}>${inventory_options}</select>
                    <input
                        type="number"
                        name=${i}
                        value=${skytc[i < 1024 ? "inventory" : "inventory_backup"][j] >>> 16}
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
    const sepith_backup = document.getElementById("sepith_backup");
    sepith_backup.addEventListener("change", (e) => {
        if (e.target.validity.valid)
            skytc.sepith_backup[e.target.name] = e.target.value;
        e.target.value = skytc.sepith_backup[e.target.name];
    });
}

function inventory_callbacks() {
    const inventory = document.getElementById("inventory");
    inventory.querySelectorAll("select").forEach(select => {
        const idx = select.name < 1024 ? select.name : select.name - 1024;
        select.value = skytc[select.name < 1024 ? "inventory" : "inventory_backup"][idx] & 0xFFFF;
    });
    Array.from(inventory.children).forEach(slot => {
        const select = slot.querySelector("select");
        const input = slot.querySelector("input");
        slot.addEventListener("change", () => {
            // I have no idea why addition doesn't work instead of or.
            const idx = select.name < 1024 ? select.name : select.name - 1024;
            if (input.validity.valid) {
                skytc[select.name < 1024 ? "inventory" : "inventory_backup"][idx] = (input.value << 16) | select.value;
            }
            else {
                const quantity = skytc[select.name < 1024 ? "inventory" : "inventory_backup"][idx] >>> 16;
                skytc[select.name < 1024 ? "inventory" : "inventory_backup"][idx] = (quantity << 16) | select.value;
            }
            input.value = skytc[select.name < 1024 ? "inventory" : "inventory_backup"][idx] >>> 16;
        });
    });
}
