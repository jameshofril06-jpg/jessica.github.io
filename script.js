const noButton = document.getElementById("noButton");
const yesButton = document.getElementById("yesButton");

noButton.addEventListener("mouseover", () => {
    // Calculate random position within the viewport
    const maxX = window.innerWidth - noButton.offsetWidth;
    const maxY = window.innerHeight - noButton.offsetHeight;

    // Ensure the button stays within bounds
    const randomX = Math.max(0, Math.floor(Math.random() * maxX));
    const randomY = Math.max(0, Math.floor(Math.random() * maxY));

    noButton.style.position = "absolute";
    noButton.style.left = `${randomX}px`;
    noButton.style.top = `${randomY}px`;
});

// Prevent clicking if they somehow manage to hover and click (e.g. mobile or very fast)
noButton.addEventListener("click", (e) => {
    e.preventDefault();
});
