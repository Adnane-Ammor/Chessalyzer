// chessalyzer.js

if (window.location.hostname.includes('wintrchess.com')) {
    // ----- WintrChess.com: auto-fill only if auto=1 is in the URL -----
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('auto') === '1') {
        function fillUsernameAndAnalyze() {
            browser.storage.local.get('chessUsername').then(result => {
                if (!result.chessUsername) return;

                const username = result.chessUsername;
                const textarea = document.querySelector('textarea.F4_zJ5lO9K5VVnbRoZC1');
                // Correct button selector using both actual classes
                const button = document.querySelector('button.rHBNQrpvd7mwKp3HqjVQ.qgX0SwOb9DIhILObqMfd');

                if (textarea && button) {
                    textarea.value = username;
                    textarea.dispatchEvent(new Event('input', { bubbles: true }));
                    button.click();
                    console.log(`Auto-filled username "${username}" and clicked Analyze.`);
                } else {
                    const observer = new MutationObserver((mutations, obs) => {
                        const ta = document.querySelector('textarea.F4_zJ5lO9K5VVnbRoZC1');
                        const btn = document.querySelector('button.rHBNQrpvd7mwKp3HqjVQ.qgX0SwOb9DIhILObqMfd');
                        if (ta && btn) {
                            obs.disconnect();
                            ta.value = username;
                            ta.dispatchEvent(new Event('input', { bubbles: true }));
                            btn.click();
                            console.log(`Auto-filled username "${username}" and clicked Analyze.`);
                        }
                    });
                    observer.observe(document.body, { childList: true, subtree: true });
                }
            }).catch(error => console.error("Error retrieving username:", error));
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', fillUsernameAndAnalyze);
        } else {
            fillUsernameAndAnalyze();
        }
    }
} else if (window.location.hostname.includes('chess.com')) {
    // ----- Chess.com: unchanged (watch for game-over and send message) -----
    const observer = new MutationObserver((mutations, obs) => {
        const gameOverModal = document.querySelector('.game-over-modal-content');
        if (gameOverModal) {
            obs.disconnect();

            browser.storage.local.get('chessUsername').then(result => {
                let targetUrl = "https://wintrchess.com/analysis";
                if (result.chessUsername) {
                    targetUrl += `?user=${encodeURIComponent(result.chessUsername)}`;
                }
                browser.runtime.sendMessage({ action: 'openWintrChess', url: targetUrl });
                console.log("Opening new tab with:", targetUrl);
            }).catch(error => {
                console.error("Error retrieving username:", error);
                browser.runtime.sendMessage({ action: 'openWintrChess', url: "https://wintrchess.com/analysis" });
            });
        }
    });

    observer.observe(document.body, { childList: true, subtree: true });
}