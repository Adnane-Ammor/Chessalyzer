// chess_popup.js

// Load saved username when popup opens
window.addEventListener('load', () => {
    browser.storage.local.get('chessUsername').then(result => {
        if (result.chessUsername) {
            const displayDiv = document.createElement('div');
            displayDiv.innerHTML = `<p>Saved username: <strong>${result.chessUsername}</strong></p>`;
            document.getElementById('popup-content').appendChild(displayDiv);
        }
    }).catch(error => console.error("Error loading username:", error));
});

// Save username
document.getElementById("save_btn").addEventListener("click", () => { 
    const userInput = document.getElementById("user_input").value;
    
    if (userInput.trim() === "") {
        alert("Please enter a username");
        return;
    }
    
    browser.storage.local.set({ chessUsername: userInput }).then(() => {
        console.log("Saved username:", userInput);
        alert(`Username "${userInput}" saved!`);
    }).catch(error => {
        console.error("Error saving username:", error);
        alert("Failed to save username. See console for details.");
    });
});