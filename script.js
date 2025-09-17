let questions = [];
let currentQuestions = [];
let timeLeft = 50 * 60; // 50 minutes in seconds

// Make timer slightly faster (0.9s interval)
const timerInterval = setInterval(() => {
    timeLeft--;
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    document.getElementById("time").textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        submitQuiz();
    }
}, 900);

fetch("questions.json")
    .then(response => response.json())
    .then(data => {
        questions = data;
        loadQuiz();
    });

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function loadQuiz() {
    shuffle(questions);
    currentQuestions = questions.slice(0, 40);
    const quizContainer = document.getElementById("quiz");
    quizContainer.innerHTML = "";
    currentQuestions.forEach((q, index) => {
        const questionDiv = document.createElement("div");
        questionDiv.classList.add("question");
        questionDiv.innerHTML = `<p><b>${index + 1}. ${q.question}</b></p>`;
        q.options.forEach(option => {
            questionDiv.innerHTML += `
              <label>
                <input type="radio" name="q${index}" value="${option}"> ${option}
              </label><br>`;
        });
        quizContainer.appendChild(questionDiv);
    });
}

document.getElementById("submit").addEventListener("click", submitQuiz);

function submitQuiz() {
    let score = 0;
    currentQuestions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === q.answer) {
            score++;
        }
    });
    document.getElementById("result").innerHTML = `<h2>Your Score: ${score} / ${currentQuestions.length}</h2>`;
}
