let count = 0;

function changeMessage() {
    const messageElement = document.getElementById('message');

    // Advance one message per click and wrap back to 1 after 5.
    count = (count % 5) + 1;
    messageElement.textContent = "This is message " + count;
}
