
const $ = id => document.getElementById(id);

const pokemon = [
    ["Bulbasaur", "フシギダネ", "grass/poison"],
    ["Ivysaur", "フシギソウ", "grass/poison"],
    ["Venusaur", "フシギバナ", "grass/poison"],
    ["Charmander", "ヒトカゲ", "fire"],
    ["Charmeleon", "リザード", "fire"],
    ["Charizard", "リザードン", "fire/flying"],
    ["Squirtle", "ゼニガメ", "water"],
    ["Wartortle", "カメール", "water"],
    ["Blastoise", "カメックス", "water"],
    ["Caterpie", "キャタピー", "bug"],
    ["Metapod", "トランセル", "bug"],
    ["Butterfree", "バタフリー", "bug/flying"],
    ["Weedle", "ビードル", "bug/poison"],
    ["Kakuna", "コクーン", "bug/poison"],
    ["Beedrill", "スピアー", "bug/poison"],
    ["Pidgey", "ポッポ", "normal/flying"],
    ["Pidgeotto", "ピジョン", "normal/flying"],
    ["Pidgeot", "ピジョット", "normal/flying"],
    ["Rattata", "コラッタ", "normal"],
    ["Raticate", "ラッタ", "normal"],
    ["Spearow", "オニスズメ", "normal/flying"],
    ["Fearow", "オニドリル", "normal/flying"],
    ["Ekans", "アーボ", "poison"],
    ["Arbok", "アーボック", "poison"],
    ["Pikachu", "ピカチュウ", "electric"],
    ["Raichu", "ライチュウ", "electric"],
    ["Sandshrew", "サンド", "ground"],
    ["Sandslash", "サンドパン", "ground"],
    ["Nidoran♀", "ニドラン♀", "poison"],
    ["Nidorina", "ニドリーナ", "poison"],
    ["Nidoqueen", "ニドクイン", "poison/ground"],
    ["Nidoran♂", "ニドラン♂", "poison"],
    ["Nidorino", "ニドリーノ", "poison"],
    ["Nidoking", "ニドキング", "poison/ground"],
    ["Clefairy", "ピッピ", "fairy"],
    ["Clefable", "ピクシー", "fairy"],
    ["Vulpix", "ロコン", "fire"],
    ["Ninetales", "キュウコン", "fire"],
    ["Jigglypuff", "プリン", "normal/fairy"],
    ["Wigglytuff", "プクリン", "normal/fairy"],
    ["Zubat", "ズバット", "poison/flying"],
    ["Golbat", "ゴルバット", "poison/flying"],
    ["Oddish", "ナゾノクサ", "grass/poison"],
    ["Gloom", "クサイハナ", "grass/poison"],
    ["Vileplume", "ラフレシア", "grass/poison"],
    ["Paras", "パラス", "bug/grass"],
    ["Parasect", "パラセクト", "bug/grass"],
    ["Venonat", "コンパン", "bug/poison"],
    ["Venomoth", "モルフォン", "bug/poison"],
    ["Diglett", "ディグダ", "ground"],
    ["Dugtrio", "ダグトリオ", "ground"],
    ["Meowth", "ニャース", "normal"],
    ["Persian", "ペルシアン", "normal"],
    ["Psyduck", "コダック", "water"],
    ["Golduck", "ゴルダック", "water"],
    ["Mankey", "マンキー", "fighting"],
    ["Primeape", "オコリザル", "fighting"],
    ["Growlithe", "ガーディ", "fire"],
    ["Arcanine", "ウインディ", "fire"],
    ["Poliwag", "ニョロモ", "water"],
    ["Poliwhirl", "ニョロゾ", "water"],
    ["Poliwrath", "ニョロボン", "water/fighting"],
    ["Abra", "ケーシィ", "psychic"],
    ["Kadabra", "ユンゲラー", "psychic"],
    ["Alakazam", "フーディン", "psychic"],
    ["Machop", "ワンリキー", "fighting"],
    ["Machoke", "ゴーリキー", "fighting"],
    ["Machamp", "カイリキー", "fighting"],
    ["Bellsprout", "マダツボミ", "grass/poison"],
    ["Weepinbell", "ウツドン", "grass/poison"],
    ["Victreebel", "ウツボット", "grass/poison"],
    ["Tentacool", "メノクラゲ", "water/poison"],
    ["Tentacruel", "ドククラゲ", "water/poison"],
    ["Geodude", "イシツブテ", "rock/ground"],
    ["Graveler", "ゴローン", "rock/ground"],
    ["Golem", "ゴローニャ", "rock/ground"],
    ["Ponyta", "ポニータ", "fire"],
    ["Rapidash", "ギャロップ", "fire"],
    ["Slowpoke", "ヤドン", "water/psychic"],
    ["Slowbro", "ヤドラン", "water/psychic"],
    ["Magnemite", "コイル", "electric/steel"],
    ["Magneton", "レアコイル", "electric/steel"],
    ["Farfetch’d", "カモネギ", "normal/flying"],
    ["Doduo", "ドードー", "normal/flying"],
    ["Dodrio", "ドードリオ", "normal/flying"],
    ["Seel", "パウワウ", "water"],
    ["Dewgong", "ジュゴン", "water/ice"],
    ["Grimer", "ベトベター", "poison"],
    ["Muk", "ベトベトン", "poison"],
    ["Shellder", "シェルダー", "water"],
    ["Cloyster", "パルシェン", "water/ice"],
    ["Gastly", "ゴース", "ghost/poison"],
    ["Haunter", "ゴースト", "ghost/poison"],
    ["Gengar", "ゲンガー", "ghost/poison"],
    ["Onix", "イワーク", "rock/ground"],
    ["Drowzee", "スリープ", "psychic"],
    ["Hypno", "スリーパー", "psychic"],
    ["Krabby", "クラブ", "water"],
    ["Kingler", "キングラー", "water"],
    ["Voltorb", "ビリリダマ", "electric"],
    ["Electrode", "マルマイン", "electric"],
    ["Exeggcute", "タマタマ", "grass/psychic"],
    ["Exeggutor", "ナッシー", "grass/psychic"],
    ["Cubone", "カラカラ", "ground"],
    ["Marowak", "ガラガラ", "ground"],
    ["Hitmonlee", "サワムラー", "fighting"],
    ["Hitmonchan", "エビワラー", "fighting"],
    ["Lickitung", "ベロリンガ", "normal"],
    ["Koffing", "ドガース", "poison"],
    ["Weezing", "マタドガス", "poison"],
    ["Rhyhorn", "サイホーン", "ground/rock"],
    ["Rhydon", "サイドン", "ground/rock"],
    ["Chansey", "ラッキー", "normal"],
    ["Tangela", "モンジャラ", "grass"],
    ["Kangaskhan", "ガルーラ", "normal"],
    ["Horsea", "タッツー", "water"],
    ["Seadra", "シードラ", "water"],
    ["Goldeen", "トサキント", "water"],
    ["Seaking", "アズマオウ", "water"],
    ["Staryu", "ヒトデマン", "water"],
    ["Starmie", "スターミー", "water/psychic"],
    ["Mr. Mime", "バリヤード", "psychic/fairy"],
    ["Scyther", "ストライク", "bug/flying"],
    ["Jynx", "ルージュラ", "ice/psychic"],
    ["Electabuzz", "エレブー", "electric"],
    ["Magmar", "ブーバー", "fire"],
    ["Pinsir", "カイロス", "bug"],
    ["Tauros", "ケンタロス", "normal"],
    ["Magikarp", "コイキング", "water"],
    ["Gyarados", "ギャラドス", "water/flying"],
    ["Lapras", "ラプラス", "water/ice"],
    ["Ditto", "メタモン", "normal"],
    ["Eevee", "イーブイ", "normal"],
    ["Vaporeon", "シャワーズ", "water"],
    ["Jolteon", "サンダース", "electric"],
    ["Flareon", "ブースター", "fire"],
    ["Porygon", "ポリゴン", "normal"],
    ["Omanyte", "オムナイト", "rock/water"],
    ["Omastar", "オムスター", "rock/water"],
    ["Kabuto", "カブト", "rock/water"],
    ["Kabutops", "カブトプス", "rock/water"],
    ["Aerodactyl", "プテラ", "rock/flying"],
    ["Snorlax", "カビゴン", "normal"],
    ["Articuno", "フリーザー", "ice/flying"],
    ["Zapdos", "サンダー", "electric/flying"],
    ["Moltres", "ファイヤー", "fire/flying"],
    ["Dratini", "ミニリュウ", "dragon"],
    ["Dragonair", "ハクリュー", "dragon"],
    ["Dragonite", "カイリュー", "dragon/flying"],
    ["Mewtwo", "ミュウツー", "psychic"],
    ["Mew", "ミュウ", "psychic"]
];

const colors = {
    grass: "#dbe4cc",
    fire: "#ead1bb",
    water: "#d2e0e9",
    electric: "#f5e7a1",
    poison: "#ddc8e5",
    psychic: "#ebc5d3",
    ghost: "#cbc5dc",
    rock: "#d8ceae",
    ground: "#e2cda8",
    bug: "#dde2b4",
    ice: "#d0e9e8",
    dragon: "#ccc5ed",
    fighting: "#dfc1b8",
    fairy: "#f0d2e2",
    normal: "#e5dfcf",
    flying: "#d8ddef",
    steel: "#d0d4d8",
    dark: "#c5b9b4"
};

const data = pokemon.map((item, index) => ({
    id: index + 1,
    name: item[0],
    jp: item[1],
    types: item[2].split("/")
}));

let fav = [];
let current = 0;

try {
    fav = JSON.parse(
        localStorage.getItem("archive-favs") || "[]"
    );

    if (!Array.isArray(fav)) {
        fav = [];
    }
} catch {
    fav = [];
}

function art(id, shiny = false) {
    const base = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";

    return `${base}${shiny ? "shiny/" : ""}${id}.png`;
}

const availableTypes = [
    ...new Set(data.flatMap(p => p.types))
].sort();

availableTypes.forEach(type => {
    $("type").add(
        new Option(type.toUpperCase(), type)
    );
});

function card(p) {
    const color = colors[p.types[0]] || "#e5dfcf";
    const saved = fav.includes(p.id);

    const tags = p.types.map(type => `
        <span class="tag">
            ${type.toUpperCase()}
        </span>
    `).join("");

    return `
        <article class="card" style="--type:${color}">

            <p>
                NO. ${String(p.id).padStart(3, "0")}
            </p>

            <button
                class="star ${saved ? "active" : ""}"
                data-save="${p.id}"
                aria-label="Toggle favourite"
                aria-pressed="${saved}">
                ★
            </button>

            <button class="open" data-open="${p.id}">

                <img class="art"
                     loading="lazy"
                     src="${art(p.id)}"
                     alt="${p.name}">

                <h3>${p.jp}</h3>

                <p>${p.name.toUpperCase()}</p>

                ${tags}

            </button>

        </article>
    `;
}

function render() {
    const query = $("search").value.trim().toLowerCase();
    const selectedType = $("type").value;

    const filtered = data.filter(p => {
        const matchesSearch =
            p.name.toLowerCase().includes(query) ||
            p.jp.includes(query) ||
            String(p.id).padStart(3, "0").includes(query);

        const matchesType =
            !selectedType ||
            p.types.includes(selectedType);

        return matchesSearch && matchesType;
    });

    $("grid").innerHTML = filtered.map(card).join("");

    $("status").textContent =
        `DISPLAYING ${filtered.length} / 151`;

    const favourites = data.filter(p =>
        fav.includes(p.id)
    );

    $("saved").innerHTML =
        favourites.map(card).join("") ||
        "<p>No favourites yet.</p>";
}

async function profile(id) {
    current = id;

    const p = data[id - 1];

    $("details").innerHTML = `
        <p>NO. ${String(id).padStart(3, "0")}</p>

        <h2>${p.jp} / ${p.name}</h2>

        <img id="portrait"
             src="${art(id)}"
             alt="${p.name}">

        <button id="shiny">
            SHINY / 色違い
        </button>

        <p id="stats">Loading statistics…</p>
    `;

    $("profile").showModal();

    let shiny = false;

    $("shiny").onclick = () => {
        shiny = !shiny;
        $("portrait").src = art(id, shiny);
    };

    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${id}`,
            {
                signal: AbortSignal.timeout(10000)
            }
        );

        if (!response.ok) {
            throw new Error("Unable to load statistics");
        }

        const details = await response.json();

        if (current !== id || !$("profile").open) {
            return;
        }

        const abilities = details.abilities.map(
            item => item.ability.name
        ).join(", ");

        const stats = details.stats.map(item => `
            <div class="stat">

                <span>${item.stat.name}</span>

                <progress
                    max="255"
                    value="${item.base_stat}">
                </progress>

                <span>${item.base_stat}</span>

            </div>
        `).join("");

        $("stats").outerHTML = `
            <div id="stats">

                <p>
                    Height: ${details.height / 10} m
                    · Weight: ${details.weight / 10} kg
                </p>

                <p>Abilities: ${abilities}</p>

                ${stats}

            </div>
        `;

    } catch {
        if (current === id && $("stats")) {
            $("stats").textContent =
                "Statistics unavailable. Check your internet connection.";
        }
    }
}

document.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    const openButton = event.target.closest("[data-open]");

    if (saveButton) {
        const id = Number(saveButton.dataset.save);

        if (fav.includes(id)) {
            fav = fav.filter(item => item !== id);
        } else {
            fav.push(id);
        }

        try {
            localStorage.setItem(
                "archive-favs",
                JSON.stringify(fav)
            );
        } catch {}

        render();

    } else if (openButton) {
        profile(Number(openButton.dataset.open));
    }
});

$("close").onclick = () => {
    $("profile").close();
};

$("search").oninput = render;

$("type").onchange = render;

render();
