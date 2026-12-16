
const chatBox = document.getElementById("chat-box");
const messageInput = document.getElementById("message");
const sendButton = document.querySelector("button");

async function sendMessage() {
  const message = messageInput.value.trim();

  if (!message) return;

  addMessage("You", message, "user");
  messageInput.value = "";
  sendButton.disabled = true;

  const loading = addMessage("Mochi AI", "Thinking...", "bot");

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Server error");
    }

    loading.textContent = "Mochi AI: " + data.reply;

  } catch (error) {
    loading.textContent =
      "Mochi AI: Sorry, please try again.";
    console.error(error);
  }

  sendButton.disabled = false;
  messageInput.focus();
}

function addMessage(name, text, type) {
  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = name + ": " + text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  return div;
}

sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});
