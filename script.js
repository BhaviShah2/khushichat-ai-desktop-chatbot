async function sendMessage() {
    const input = document.querySelector("input");
    const message = input.value;
    if (!message) return;

    const chatArea = document.querySelector(".chat-area");

    // User ka message dikhao
    chatArea.innerHTML += `
        <div class="message user">
            <div class="bubble">
                ${message}
            </div>
        </div>
    `;

    input.value = "";
    chatArea.scrollTop = chatArea.scrollHeight;

    // Typing indicator dikhao
    chatArea.innerHTML += `
        <div class="message bot typing-indicator">
            <img src="assests/pixelgirl.jpg" class="avatar">
            <div class="bubble">Khushi is typing...</div>
        </div>
    `;
    chatArea.scrollTop = chatArea.scrollHeight;

    const response = await fetch(
        "http://localhost:3000/chat",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        }
    );

    const data = await response.json();

    // Typing indicator hatao
    const typingBubble = document.querySelector(".typing-indicator");
    if (typingBubble) typingBubble.remove();

    // Actual reply dikhao
    chatArea.innerHTML += `
        <div class="message bot">
        <img src="assests/pixelgirl.jpg" class="avatar">
            <div class="bubble">
                ${data.reply}
            </div>
        </div>
    `;

    chatArea.scrollTop = chatArea.scrollHeight;
}