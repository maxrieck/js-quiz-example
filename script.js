const startContainer = document.getElementById("start-container");
    const startButton = document.getElementById("start-button");

    startButton.addEventListener("click", () => {
      startContainer.classList.add("hidden");
      quizContainer.classList.remove("hidden");
      loadQuestion();
    });
    const quizData = [
      {
        question: "Which array method adds an item to the end?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: 0
      },
      {
        question: "Which keyword declares a block-scoped variable?",
        options: ["var", "let", "const", "both let & const"],
        answer: 3
      },
      {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Method", "Desktop Or Mobile", "Document Or Module"],
        answer: 0
      },
      {
        question: "Which loop runs at least once before checking condition?",
        options: ["for", "while", "do...while", "foreach"],
        answer: 2
      }
    ];

    let currentIndex = 0;
    let score = 0;

    const questionContainer = document.getElementById("question-container");
    const optionsContainer = document.getElementById("options-container");
    const nextButton = document.getElementById("next-button");
    const scoreContainer = document.getElementById("score-container");
    const quizContainer = document.getElementById("quiz-container");
    const scoreText = document.getElementById("score");

    function loadQuestion() {
      nextButton.classList.add("hidden");
      optionsContainer.innerHTML = "";

      const currentQuestion = quizData[currentIndex];
      questionContainer.textContent = currentQuestion.question;

      currentQuestion.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.addEventListener("click", () => selectOption(index, btn));
        optionsContainer.appendChild(btn);
      });
    }

    function selectOption(selectedIndex, button) {
      const currentQuestion = quizData[currentIndex];
      const buttons = optionsContainer.querySelectorAll("button");

      buttons.forEach(btn => (btn.disabled = true));

      if (selectedIndex === currentQuestion.answer) {
        button.classList.add("correct");
        score++;
      } else {
        button.classList.add("incorrect");
        buttons[currentQuestion.answer].classList.add("correct");
      }

      nextButton.classList.remove("hidden");
    }

    nextButton.addEventListener("click", () => {
      currentIndex++;

      if (currentIndex < quizData.length) {
        // loadQuestion(); // now controlled by Start button
      } else {
        showScore();
      }
    });

    function showScore() {
      quizContainer.classList.add("hidden");
      scoreContainer.classList.remove("hidden");
      scoreText.textContent = `You scored ${score} out of ${quizData.length}`;
    }

    document.getElementById("restart-button").addEventListener("click", () => {
      currentIndex = 0;
      score = 0;
      scoreContainer.classList.add("hidden");
      quizContainer.classList.remove("hidden");
      loadQuestion();
    });

    loadQuestion();