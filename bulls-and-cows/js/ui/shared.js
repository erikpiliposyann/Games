// Create a reusable history section.
export function createHistory() {
    return `
        <section class="history">
            <div class="panel-header">
                <h2>Guess History</h2>

                <span class="counter history-count">
                    0 GUESSES
                </span>
            </div>

            <ul class="history-list"></ul>

            <p class="empty-history">
                No guesses yet. Let's start!
            </p>
        </section>
    `;
}

// Display the latest guesses first.
export function renderHistory(container, history) {
    const list = container.querySelector(".history-list");

    const count = container.querySelector(".history-count");

    const emptyHistory = container.querySelector(".empty-history");

    list.innerHTML = "";

    history.forEach((item, index) => {
        const listItem = document.createElement("li");

        const attempt = document.createElement("span");
        attempt.className = "history-attempt";
        attempt.textContent = `#${index + 1}`;

        const guess = document.createElement("strong");
        guess.className = "history-guess";
        guess.textContent = item.guess;

        const bulls = document.createElement("span");
        bulls.className = "history-bulls";
        bulls.textContent = `${item.bulls} Bulls`;

        const cows = document.createElement("span");
        cows.className = "history-cows";
        cows.textContent = `${item.cows} Cows`;

        listItem.append(attempt, guess, bulls, cows);

        list.prepend(listItem);
    });

    count.textContent = history.length === 1
        ? "1 GUESS"
        : `${history.length} GUESSES`;

    emptyHistory.hidden = history.length > 0;

    list.scrollTop = 0;
}

// Display feedback, errors or game results.
export function showMessage(container, message, type = "success") {
    const element = container.querySelector(".message");

    element.textContent = message;

    element.className = `message ${type}`;
}

// Enable or disable the current player's controls.
export function setControlsDisabled(container, disabled) {
    const controls = container.querySelectorAll("input, .submit-button");

    controls.forEach(control => {
        control.disabled = disabled;
    });
}