
// Interactive lesson functionality

let currentPage = 0;

const pages = document.querySelectorAll(".lesson-page");
const progressBar = document.getElementById("progress-bar");
const pageCounter = document.getElementById("page-counter");
const backButton = document.getElementById("back-button");
const nextButton = document.getElementById("next-button");

function showPage() {

    pages.forEach((page, index) => {
        page.classList.toggle("active", index === currentPage);
    });

    const progress = ((currentPage + 1) / pages.length) * 100;

    progressBar.style.width = progress + "%";

    pageCounter.textContent =
        `${currentPage + 1} / ${pages.length}`;

    backButton.disabled = currentPage === 0;

    if (currentPage === pages.length - 1) {
        nextButton.textContent = "Replay episode ↻";
    } else {
        nextButton.textContent = "Continue →";
    }

    window.scrollTo(0, 0);
}

function nextPage() {

    if (currentPage < pages.length - 1) {
        currentPage++;
    } else {
        currentPage = 0;

        document.querySelectorAll(".answer-button")
            .forEach(button => {
                button.classList.remove("correct", "incorrect");
            });

        document.querySelectorAll(".feedback")
            .forEach(feedback => {
                feedback.textContent = "";
                feedback.classList.remove("correct", "incorrect");
            });
    }

    showPage();
}

function previousPage() {

    if (currentPage > 0) {
        currentPage--;
        showPage();
    }
}

// Interactive questions

function checkAnswer(question, correct, button) {

    const feedback = document.getElementById(
        "feedback-" + question
    );

    const options = button.parentElement.querySelectorAll(
        ".answer-button"
    );

    options.forEach(option => {
        option.classList.remove("correct", "incorrect");
    });

    feedback.classList.remove("correct", "incorrect");

    if (correct) {

        button.classList.add("correct");
        feedback.classList.add("correct");

        if (question === 1) {
            feedback.textContent =
                "Exactly! Writing explicit rules for every " +
                "possible appearance of a dog would be extremely " +
                "difficult. Learning patterns from examples " +
                "offers another approach.";
        }

        if (question === 2) {
            feedback.textContent =
                "Correct! You recognized patterns and applied " +
                "them to a new example. When a trained AI model " +
                "processes new information to produce an output, " +
                "we call that INFERENCE.";
        }

    } else {

        button.classList.add("incorrect");
        feedback.classList.add("incorrect");

        if (question === 1) {
            feedback.textContent =
                "Assistant A could work with sufficiently good " +
                "rules, but imagine writing rules for every " +
                "breed, angle, color and lighting condition.";
        }

        if (question === 2) {
            feedback.textContent =
                "Look again at its features and compare them " +
                "with the previous examples. Try again.";
        }
    }
}

// Initialize only on lesson pages

if (pages.length > 0) {
    showPage();
}
