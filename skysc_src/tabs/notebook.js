export function create_notebook() {
    const skyscdiv = document.getElementById("skyscdiv");
    const bp = `
    <div>
        <h3>BP:</h3>
        <input
            type="number"
            id="bp"
            min=0
            max=382
            step=1
            value=${skysc.bp.value}
        >
    </div>`;
    skyscdiv.innerHTML = `
    <div>
        ${bp}
        <div>
            <h3>Sky FC Region or Sky SC Chapter:</h3>
            <select id="skyscbntabs">
                <optgroup label="Sky FC Regions">
                    ${
                        Object.keys(skysc.notebook_fc_dict)
                            .map(label => `<option value="${label}">${label}</option>`)
                            .join("")
                    }
                </optgroup>
                <optgroup label="Sky SC Chapters">
                    ${
                        Object.keys(skysc.notebook_dict)
                            .map(label => `<option value="${label}">${label}</option>`)
                            .join("")
                    }
                </optgroup>
            </select>
        </div>
        <div id="skyscbndiv" style="-webkit-text-size-adjust: 100%; text-size-adjust: 100%"></div>
    </div>`;
    notebook_callbacks();
    const skyscbntabs = document.getElementById("skyscbntabs");
    function tab_sel() {
        if (
            skyscbntabs.value == "Prolouge" ||
            skyscbntabs.value == "Finale" ||
            skyscbntabs.value == "Unknown SC" ||
            skyscbntabs.value.startsWith("Chapter")
        )
            create_quests(skyscbntabs.value);
        else
            create_quests_fc(skyscbntabs.value);
    }
    skyscbntabs.addEventListener("change", tab_sel);
    tab_sel();
}

function notebook_callbacks() {
    const bp = document.getElementById("bp");
    bp.addEventListener("change", () => {
        if (bp.validity.valid)
            skysc.bp.value = bp.value;
        bp.value = skysc.bp.value;
    });
}

function create_quests(chapter) {
    const skyscbndiv = document.getElementById("skyscbndiv");
    skyscbndiv.innerHTML = skysc.notebook_dict[chapter]
        .map(name => create_quest(name, null, chapter))
        .join("");
    quest_callbacks(null, chapter);
}

function create_quests_fc(region) {
    const skyscbndiv = document.getElementById("skyscbndiv");
    skyscbndiv.innerHTML = skysc.notebook_fc_dict[region]
        .map(name => create_quest(name, region, null))
        .join("");
    quest_callbacks(region, null);
}

function create_quest(name, region, chapter) {
    const quest = chapter ? skysc.quests[skysc.quest_dict[name]] : skysc.quests_fc[skysc.quest_fc_dict[name]];
    const state = `
    <div>
        <label style="display: flex; align-items: center; gap: 10px">
            Bit 0:
            <input
                type=checkbox
                name="state"
                value=${1 << 0}
                ${quest.state.value & (1 << 0) ? "checked" : ""}
            >
        </label>
        <label style="display: flex; align-items: center; gap: 10px">
            Viewed:
            <input
                type=checkbox
                name="state"
                value=${1 << 1}
                ${quest.state.value & (1 << 1) ? "checked" : ""}
            >
        </label>
        <label style="display: flex; align-items: center; gap: 10px">
            Accepted 1:
            <input
                type=checkbox
                name="state"
                value=${1 << 2}
                ${quest.state.value & (1 << 2) ? "checked" : ""}
            >
        </label>
        <label style="display: flex; align-items: center; gap: 10px">
            Accepted 2:
            <input
                type=checkbox
                name="state"
                value=${1 << 3}
                ${quest.state.value & (1 << 3) ? "checked" : ""}
            >
        </label>
        <label style="display: flex; align-items: center; gap: 10px">
            Completed:
            <input
                type=checkbox
                name="state"
                value=${1 << 4}
                ${quest.state.value & (1 << 4) ? "checked" : ""}
            >
        </label>
        <label style="display: flex; align-items: center; gap: 10px">
            Reported:
            <input
                type=checkbox
                name="state"
                value=${1 << 5}
                ${quest.state.value & (1 << 5) ? "checked" : ""}
            >
        </label>
        <label style="display: flex; align-items: center; gap: 10px">
            Expired:
            <input
                type=checkbox
                name="state"
                value=${1 << 6}
                ${quest.state.value & (1 << 6) ? "checked" : ""}
            >
        </label>
        <label style="display: flex; align-items: center; gap: 10px">
            Bit 7:
            <input
                type=checkbox
                name="state"
                value=${1 << 7}
                ${quest.state.value & (1 << 7) ? "checked" : ""}
            >
        </label>
    </div>`;
    const bonus_bp = `
    <input
        type="number"
        name="bonus_bp"
        value=${quest.bonus_bp.value}
        min=${-0x8000}
        max=${0x7FFF}
        step=1
    >`;
    const bonus_mira = `
    <input
        type="number"
        name="bonus_mira"
        value=${quest.bonus_mira.value}
        min=${-0x8000}
        max=${0x7FFF}
        step=1
    >`;
    let progress = "<div>";
    for (let i = 0; i < 16; i++) {
        let comment = "";
        if (chapter)
            comment = name in skysc.quest_progress_dict[chapter] ? skysc.quest_progress_dict[chapter][name][i] : "";
        if (region)
            comment = name in skysc.quest_progress_fc_dict[region] ? skysc.quest_progress_fc_dict[region][name][i] : "";
        progress += `
        <label style="display: flex; align-items: center; gap: 10px">
            Bit ${i}:
            <input
                type=checkbox
                name="progress"
                value=${1 << i}
                ${quest.progress.value & (1 << i) ? "checked" : ""}
            >
            ${comment}
        </label>`;
    }
    progress += "</div>";
    return `
    <details id="${name}">
        <summary><h3>${name}:</h3></summary>
        <h4>State:</h4>
        ${state}
        <h4>Bonus BP:</h4>
        ${bonus_bp}
        <h4>Bonus Mira:</h4>
        ${bonus_mira}
        <h4>Progress:</h4>
        ${progress}
    </details>`;
}

function quest_callbacks(region, chapter) {
    const d = chapter ? skysc.notebook_dict[chapter] : skysc.notebook_fc_dict[region];
    d.forEach(name => {
        const quest = skysc.quests_fc[skysc[chapter ? "quest_dict" : "quest_fc_dict"][name]];
        const questdiv = document.getElementById(name);
        questdiv.querySelectorAll("input[name=state]").forEach(input => {
            input.addEventListener("change", () => {
                if (input.checked)
                    quest.state.value |= input.value;
                else
                    quest.state.value &= ~input.value;
            });
        });
        questdiv.querySelectorAll("input[name=bonus_bp]").forEach(input => {
            input.addEventListener("change", () => {
                if (input.validity.valid)
                    quest.bonus_bp.value = input.value;
                input.value = quest.bonus_bp.value;
            });
        });
        questdiv.querySelectorAll("input[name=bonus_mira]").forEach(input => {
            input.addEventListener("change", () => {
                if (input.validity.valid)
                    quest.bonus_mira.value = input.value;
                input.value = quest.bonus_mira.value;
            });
        });
        questdiv.querySelectorAll("input[name=progress]").forEach(input => {
            input.addEventListener("change", () => {
                if (input.checked)
                    quest.progress.value |= input.value;
                else
                    quest.progress.value &= ~input.value;
            });
        });
    });
}
