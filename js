
let count = 0;

function changeText() {
    document.getElementById("message").innerText =
        "Welcome! Website is interactive.";
}

function increaseCount() {
    count++;

    document.getElementById("count").innerText =
        "Count: " + count;
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}
