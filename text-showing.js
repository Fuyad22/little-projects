const text = document.getElementById("text");
const updateBtn = document.getElementById("updateBtn");

const messages = [
    "Text updated!",
    "Text updated again!",
    "Text updated multiple times!",
    "You can keep clicking to rotate messages."
];

let count = 0;

function updateText() {
    if (!text) {
        return;
    }

    const messageIndex = count % messages.length;
    text.textContent = messages[messageIndex];
    count++;
}

if (text) {
    text.textContent = "Hello, World!";
}

if (updateBtn) {
    updateBtn.addEventListener("click", updateText);
}