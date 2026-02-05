const button = document.getElementById("run-btn");

const container = document.getElementById("container");

function moveButton(mouseX, mouseY) {
    const containerRect = container.getBoundingClientRect();
    const btnRect = button.getBoundingClientRect();

    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;

    let newX = btnRect.left + (btnRect.left - mouseX) * 0.6;
    let newY = btnRect.top + (btnRect.top - mouseY) * 0.6;

    // Convert viewport coords → container coords
    newX -= containerRect.left;
    newY -= containerRect.top;

    // Keep inside container
    newX = Math.max(0, Math.min(container.clientWidth - btnWidth, newX));
    newY = Math.max(0, Math.min(container.clientHeight - btnHeight, newY));

    button.style.left = `${newX}px`;
    button.style.top = `${newY}px`;
    button.style.transform = "none";
}

container.addEventListener("mousemove", (e) => {
    const btnRect = button.getBoundingClientRect();
    const distance = Math.hypot(
        e.clientX - (btnRect.left + btnRect.width / 2),
        e.clientY - (btnRect.top + btnRect.height / 2)
    );

    if (distance < 120) {
        moveButton(e.clientX, e.clientY);
    }
});