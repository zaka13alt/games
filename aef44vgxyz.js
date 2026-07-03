(function () {

const gamesList = [
    { name: "Retro Bowl", url: "placeholder" },
    { name: "Slope", url: "dl://https://raw.githubusercontent.com/ReznorsRevenge1/slope/refs/heads/main/index.html" },
    { name: "Tunnel Rush", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/tunnel-rush/index.html" },
    { name: "Tetris", url: "dl://https://gist.githubusercontent.com/straker/3c98304f8a6a9174efd8292800891ea1/raw/f22e19c62eac945e098915ac033bb62a92a2c374/tetris.html" },
    { name: "EaglercraftX 1.9.4", url: "data:text/html;charset=utf-8,%3Chtml%3E%3Cbody%20style%3D%22background-color%3A%23000%3Bcolor%3A%23fff%3Bfont-family%3Asans-serif%3Bdisplay%3Aflex%3Bjustify-content%3Acenter%3Balign-items%3Acenter%3Bheight%3A100vh%3Bmargin%3A0%3B%22%3E%3Ch1%3Enot%20implemented%20yet%3C%2Fh1%3E%3C%2Fbody%3E%3C%2Fhtml%3E" },
    { name: "EaglercraftX 1.12.2", url: "dl://https://raw.githubusercontent.com/JessePinkman27/eaglercraft-1.12.2/refs/heads/main/offline_download/js/Eaglercraft_1.12_Offline_en_US.html" },
    { name: "EaglercraftX 1.5.2", url: "https://cdn.esm.sh/gh/daditto2012/eaglercraft-versions@85c8e3d/Minecraft%201.5.2.html" },

     { name: "EaglercraftX 1.8.8", url: "https://cdn.esm.sh/gh/eaglercraft1-8/eaglercraft1-8.github.io@b068453/index.html" },
    { name: "BitLife", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/bitlife/index.html" },
    { name: "2048", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/2048/index.html" },
    { name: "Cookie Clicker", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/cookie-clicker/index.html" },
    { name: "Flappy Bird", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/flappy-bird/index.html" }
];

const hub = document.createElement("div");
hub.style = `
position:fixed;
inset:0;
background:#121212;
display:flex;
flex-direction:column;
font-family:Arial;
z-index:999999;
color:white;
`;

hub.innerHTML = `
<div style="padding:14px;background:#1e1e1e;display:flex;justify-content:space-between;align-items:center;">
    <h2 style="margin:0;color:#ff5252;">Games</h2>
</div>

<div id="grid" style="
    padding:20px;
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(160px,1fr));
    gap:15px;
    overflow:auto;
    max-height:100%;
"></div>
`;

document.body.appendChild(hub);

const grid = document.getElementById("grid");

function openGame(game) {

    hub.innerHTML = `
        <div id="viewer" style="
            position:fixed;
            inset:0;
            background:black;
            z-index:999999;
        ">
            <button id="closeGame" style="
                position:absolute;
                top:12px;
                left:12px;
                z-index:1000000;
                padding:10px 16px;
                background:#ff5252;
                border:none;
                color:white;
                border-radius:6px;
                cursor:pointer;
                font-weight:bold;
            ">Close</button>
        </div>
    `;

    const viewer = document.getElementById("viewer");

    const frame = document.createElement("iframe");
    frame.style = `
        width:100%;
        height:100%;
        border:none;
    `;

    (async () => {
        try {
            if (game.url.startsWith("dl://")) {
                const res = await fetch(game.url.slice(5));
                frame.srcdoc = await res.text();
            } else {
                frame.src = game.url;
            }
            viewer.appendChild(frame);
        } catch (e) {
            viewer.innerHTML += `<div style="color:red;text-align:center;margin-top:100px;">Failed to load<br>${e.message}</div>`;
        }
    })();

    document.getElementById("closeGame").onclick = () => {
        hub.remove();
    };
}

gamesList.forEach(game => {

    const card = document.createElement("div");

    card.style = `
        background:#242424;
        padding:18px;
        border-radius:12px;
        cursor:pointer;
        text-align:center;
        transition:.2s;
        font-weight:bold;
    `;

    card.innerHTML = `🎮<br>${game.name}`;

    card.onmouseenter = () => card.style.background = "#333";
    card.onmouseleave = () => card.style.background = "#242424";

    card.onclick = () => openGame(game);

    grid.appendChild(card);
});

})();
