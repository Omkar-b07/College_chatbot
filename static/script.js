document.addEventListener("DOMContentLoaded", function () {
    console.log("JavaScript Loaded!"); // Debugging line

    const chatBox = document.getElementById("chat-box");
    const userInput = document.getElementById("user-input");
    const sendButton = document.getElementById("send-button");

    if (!chatBox || !userInput || !sendButton) {
        console.error("One or more elements are missing!");
        return; // Stop execution if elements are missing
    }

    sendButton.addEventListener("click", function () {
        const message = userInput.value.trim();
        if (message === "") return;

        chatBox.innerHTML += `<div>User: ${message}</div>`;
        userInput.value = "";

        fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: message }),
        })
        .then(response => response.json())
        .then(data => {
            chatBox.innerHTML += `<div>Bot: ${data.response}</div>`;
        })
        .catch(error => {
            chatBox.innerHTML += `<div>Error: Unable to connect.</div>`;
            console.error("Error:", error);
        });
    });

    userInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            sendButton.click();
        }
    });
});
