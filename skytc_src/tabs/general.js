export function create_general() {
    const skytcdiv = document.getElementById("skytcdiv");
    const playtime = create_playtime();
    const difficulty = `
    <h3>Difficulty:</h3>
    <select id="difficulty">
        <option value=3>Easy</option>
        <option value=0>Normal</option>
        <option value=1>Hard</option>
        <option value=2>Nightmare</option>
    </select>`;
    const party_options = Object.entries(skytc.character_dict)
        .map(([label, value]) => `\n\t<option value=${value}>${label}</option>`)
        .join("");
    const party = `
    <div>
        <h3>Party:</h3>
        <div id="party">
            <div style="display: flex">
                <select name=0>
                    ${party_options}
                </select>
                <select name=1>
                    ${party_options}
                </select>
                <select name=2>
                    ${party_options}
                </select>
                <select name=3>
                    ${party_options}
                </select>
            </div>
            <div style="display: flex">
                <select name=4>
                    ${party_options}
                </select>
                <select name=5>
                    ${party_options}
                </select>
                <select name=6>
                    ${party_options}
                </select>
                <select name=7>
                    ${party_options}
                </select>
            </div>
            <div style="display: flex">
                <select name=8>
                    ${party_options}
                </select>
                <select name=9>
                    ${party_options}
                </select>
                <select name=10>
                    ${party_options}
                </select>
                <select name=11>
                    ${party_options}
                </select>
            </div>
            <div style="display: flex">
                <select name=12>
                    ${party_options}
                </select>
                <select name=13>
                    ${party_options}
                </select>
                <select name=14>
                    ${party_options}
                </select>
                <select name=15>
                    ${party_options}
                </select>
            </div>
        </div>
    </div>`;
    const mira = `
    <div>
        <h3>Mira:</h3>
        <input
            type="number"
            id="mira"
            min=0
            max=99999999
            step=1
            value=${skytc.mira.value}
        >
    </div>`;
    const mira_backup = `
    <div>
        <h3>Backup Mira:</h3>
        <input
            type="number"
            id="mira_backup"
            min=0
            max=999999
            step=1
            value=${skytc.mira_backup.value}
        >
    </div>`;
    const medals = true ? "" : `
    <div>
        <h3>Casino Medals:</h3>
        <input
            type="number"
            id="medals"
            min=0
            max=999999
            step=1
            value=${skytc.medals.value}
        >
    </div>`;
    skytcdiv.innerHTML = `
    <div>
        ${playtime}
        ${difficulty}
        ${party}
    <div style="display: flex; align-items: center; gap: 20px">
        ${mira}
        ${mira_backup}
    <div>
        ${medals}
    </div>`;
    general_callbacks();
}

function create_playtime() {
    const playtime = skytc.get_playtime();
    return `
    <h3>Playtime:</h3>
    <div id="playtime" style="display: flex; gap: 20px">
        <input
            type="number"
            id="hours"
            min=0
            max=299
            step=1
            value=${playtime[0]}
        >
        <input
            type="number"
            id="minutes"
            min=0
            max=59
            step=1
            value=${playtime[1]}
        >
        <input
            type="number"
            id="seconds"
            min=0
            max=59
            step=1
            value=${playtime[2]}
        >
    </div>`;
}

function playtime_callbacks() {
    const playtime = document.getElementById("playtime");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");
    function update_playtime() {
        if (
            hours.validity.valid &&
            minutes.validity.valid &&
            seconds.validity.valid
        ) {
            skytc.set_playtime(
                Number(hours.value),
                Number(minutes.value),
                Number(seconds.value),
                0,
            );
        }
        const [h, m, s, f, cs] = skytc.get_playtime();
        hours.value = h;
        minutes.value = m;
        seconds.value = s;
    }
    hours.addEventListener("change", update_playtime);
    minutes.addEventListener("change", update_playtime);
    seconds.addEventListener("change", update_playtime);
}

function general_callbacks() {
    playtime_callbacks();
    const difficulty = document.getElementById("difficulty");
    difficulty.value = skytc.difficulty.value;
    difficulty.addEventListener("change", () => {
        skytc.difficulty.value = difficulty.value;
    });
    const party = document.getElementById("party");
    Array.from(party.querySelectorAll("select")).forEach(select => {
        select.value = skytc.party[select.name];
        select.addEventListener("change", () => {
            skytc.party[select.name] = select.value;
        });
    });
    const mira = document.getElementById("mira");
    mira.addEventListener("change", () => {
        if (mira.validity.valid)
            skytc.mira.value = mira.value;
        mira.value = skytc.mira.value;
    });
    const mira_backup = document.getElementById("mira_backup");
    mira_backup.addEventListener("change", () => {
        if (mira_backup.validity.valid)
            skytc.mira_backup.value = mira_backup.value;
        mira_backup.value = skytc.mira_backup.value;
    });
    /*
    const medals = document.getElementById("medals");
    medals.addEventListener("change", () => {
        if (medals.validity.valid)
            skytc.medals.value = medals.value;
        medals.value = skytc.medals.value;
    });
    */
}
