// ===== Part 1: Select DOM Elements =====
const statusText = document.querySelector("#statusText");
const countDisplay = document.querySelector("#countDisplay");
const incBtn = document.querySelector("#incBtn");
const decBtn = document.querySelector("#decBtn");
const boostBtn = document.querySelector("#boostBtn");
const resetBtn = document.querySelector("#resetBtn");

// ===== Part 2: State & Render Function =====
const counterState = {
    count: 0,
    step: 1
};

function renderCounter() {
    countDisplay.textContent = counterState.count;

   if (counterState.count > 0) {
        countDisplay.style.color = "green";
        statusText.textContent = "Counter is positive.";
    } else if (counterState.count < 0) {
        countDisplay.style.color = "crimson";
        statusText.textContent = "Counter is negative.";
    } else {
        countDisplay.style.color = "black";
        statusText.textContent = "Count is back to zero.";
    }
}

// ===== Part 3: Event Listeners =====
incBtn.addEventListener("click", () => {
    counterState.count += counterState.step;
    renderCounter();
});

decBtn.addEventListener("click", () => {
    counterState.count -= counterState.step;
    renderCounter();
});

resetBtn.addEventListener("click", () => {
    counterState.count = 0;
    renderCounter();
});
boostBtn.addEventListener("click", () => {
    counterState.count += 5;
    renderCounter();
});

// Initial render on page load
renderCounter();