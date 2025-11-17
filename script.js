let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    answered = false;
    document.getElementById("feedback").textContent = "";
    document.getElementById("next-btn").style.display = "none";

    const questionObj = questions[currentQuestion];
    document.getElementById("question").textContent = questionObj.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    questionObj.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => selectOption(index, btn);
        optionsDiv.appendChild(btn);
    });
}

function selectOption(selected, button) {
    if (answered) return;
    answered = true;

    const correct = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll("#options button");

    buttons[correct].classList.add("correct");

    if (selected === correct) {
        score++;
        document.getElementById("feedback").textContent = "✅ Correto!";
    } else {
        button.classList.add("wrong");
        document.getElementById("feedback").textContent = `❌ Errado! A resposta certa é: ${questions[currentQuestion].options[correct]}`;
    }

    document.getElementById("next-btn").style.display = "block";
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("question-container").innerHTML = "";
        document.getElementById("score").textContent = `🎉 Você acertou ${score} de ${questions.length} perguntas!`;
        document.getElementById("feedback").textContent = "";
        document.getElementById("next-btn").style.display = "none";
    }
}

loadQuestion();
