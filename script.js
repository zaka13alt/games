(function() {
    // 1. Massive JSON List of Unblocked Games (Sample)
    const gamesList  = [
    { name: "Retro Bowl", url: "placeholder" },
    { name: "Slope", url: "dl://https://raw.githubusercontent.com/ReznorsRevenge1/slope/refs/heads/main/index.html" },
    { name: "Tunnel Rush", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/tunnel-rush/index.html" },
    { name: "Tetris", url: "dl://https://gist.githubusercontent.com/straker/3c98304f8a6a9174efd8292800891ea1/raw/f22e19c62eac945e098915ac033bb62a92a2c374/tetris.html" },
    { name: "EaglerForge", url: "dl://https://raw.githubusercontent.com/Eaglercraft-Archive/injected-eaglerforge/refs/heads/main/processed.html" },
    { name: "EaglercraftX 1.8", url: "dl://https://raw.githubusercontent.com/Eaglercraft1-8/Eaglercraft1-8.github.io/refs/heads/u39/index.html" },
    { name: "BitLife", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/bitlife/index.html" },
    { name: "2048", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/2048/index.html" },
    { name: "Cookie Clicker", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/cookie-clicker/index.html" },
    { name: "Flappy Bird", url: "dl://https://raw.githubusercontent.com/zaka13alt/wg/refs/heads/main/flappy-bird/index.html" },
    { name: "Moto X3M", url: "dl://https://cdn.jsdelivr.net/gh/zaka13alt/wg@main/flashones/index.html" },
    { name: "now.gg", url: "https://nowgg.ing" }
     { name: "More Games will come soon!", url: "https://notyet.c" }
];

    // 2. Create the UI
    const container = document.createElement('div');
    container.id = 'unblocked-games-hub';
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100vw';
    container.style.height = '100vh';
    container.style.backgroundColor = '#121212';
    container.style.color = '#ffffff';
    container.style.zIndex = '999999';
    container.style.fontFamily = 'Arial, sans-serif';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';

    // UI Header
    container.innerHTML = `
        <div style="background-color: #1e1e1e; padding: 15px; display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #333;">
            <h2 style="margin: 0; font-size: 20px; color: #ff5252;">Games</h2>
            <button id="close-hub-btn" style="background-color: #ff5252; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; font-weight: bold;">Close</button>
        </div>
        <div style="display: flex; flex: 1; overflow: hidden;">
            <div id="game-sidebar" style="width: 250px; background-color: #1a1a1a; padding: 15px; overflow-y: auto; border-right: 1px solid #333;">
                <h3 style="margin-top: 0;">Games List</h3>
                <ul id="game-list-ul" style="list-style-type: none; padding: 0; margin: 0;"></ul>
            </div>
            <div id="game-viewer" style="flex: 1; background-color: #000000; position: relative; display: flex; justify-content: center; align-items: center;">
                <div id="hub-placeholder" style="text-align: center; color: #777;">
                    <h3>Select a game from the sidebar</h3>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(container);

    // 3. Close the UI
    document.getElementById('close-hub-btn').addEventListener('click', () => {
        container.remove();
    });

    // 4. Populate Sidebar
    const listUl = document.getElementById('game-list-ul');
    gamesList.forEach(game => {
        const li = document.createElement('li');
        li.style.marginBottom = '10px';
        li.innerHTML = `
            <button class="game-link" data-url="${game.url}" style="width: 100%; text-align: left; padding: 10px; background-color: #2a2a2a; color: #fff; border: none; border-radius: 4px; cursor: pointer; transition: background-color 0.2s;">
                ${game.name}
            </button>
        `;
        listUl.appendChild(li);
    });

    // 5. Handle Game Clicking / Fetching Logic
    document.querySelectorAll('.game-link').forEach(button => {
        button.addEventListener('click', async () => {
            const targetUrl = button.getAttribute('data-url');
            const viewer = document.getElementById('game-viewer');
            viewer.innerHTML = ''; // Clear previous content

            // Create iframe container
            const frame = document.createElement('iframe');
            frame.style.width = '100%';
            frame.style.height = '100%';
            frame.style.border = 'none';
            frame.style.backgroundColor = '#ffffff';

            if (targetUrl.startsWith('dl://')) {
                // Remove the protocol marker to get the actual URL
                const actualUrl = targetUrl.substring(5);

                try {
                    // Try to download and inject using `srcdoc`
                    const response = await fetch(actualUrl);
                    const htmlContent = await response.text();
                    frame.srcdoc = htmlContent;
                } catch (error) {
                    // Fallback in case of CORS or download failures
                    viewer.innerHTML = `<p style="color: #ff5252; text-align: center;">Failed to fetch content from URL.<br><small>${error.message}</small></p>`;
                    return;
                }
            } else {
                // Normal iframe behavior
                frame.src = targetUrl;
            }

            viewer.appendChild(frame);
        });
    });
})();
