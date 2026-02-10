let currentQuestion = 0;
let timer;
let timeLeft = 30;

function playMusic() {
    document.getElementById("music").play();
}

function startQuiz() {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");
    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;

        if (timeLeft === 0) {
            resetQuiz();
        }
    }, 1000);
}

function answer(correct) {
    if (!correct) {
        resetQuiz();
        return;
    }

    document.querySelectorAll(".question")[currentQuestion].classList.add("hidden");
    currentQuestion++;

    if (currentQuestion < document.querySelectorAll(".question").length) {
        document.querySelectorAll(".question")[currentQuestion].classList.remove("hidden");
    } else {
        clearInterval(timer);
        document.getElementById("quiz").classList.add("hidden");
        document.getElementById("final").classList.remove("hidden");
    }
}

function resetQuiz() {
    alert("Oops 💔 Try again!");
    location.reload();
}
