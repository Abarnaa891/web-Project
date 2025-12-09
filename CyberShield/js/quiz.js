// js/quiz.js

document.addEventListener('DOMContentLoaded', () => {
    const quizSelectionGrid = document.getElementById('quizSelectionGrid');
    const quizContainer = document.getElementById('quizContainer');
    const quizResults = document.getElementById('quizResults');
    const currentQuizTitle = document.getElementById('currentQuizTitle');
    const questionDisplay = document.getElementById('questionDisplay');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const scoreDisplay = document.getElementById('scoreDisplay');
    const totalQuestionsDisplay = document.getElementById('totalQuestionsDisplay');
    const resultsMessage = document.getElementById('resultsMessage');
    const reviewAnswersBtn = document.getElementById('reviewAnswersBtn');
    const answersReview = document.getElementById('answersReview');

    let selectedQuiz = null;
    let currentQuestionIndex = 0;
    let userAnswers = []; // Store selected option for each question

    // --- Quiz Selection Display ---
    const renderQuizSelection = () => {
        quizSelectionGrid.innerHTML = '';
        quizzes.forEach(quiz => {
            const quizCard = document.createElement('div');
            quizCard.classList.add('quiz-card');
            quizCard.setAttribute('data-quiz-id', quiz.id); // Store ID for click handling

            quizCard.innerHTML = `
                <h3>${quiz.title}</h3>
                <p>${quiz.description}</p>
                <button class="btn btn-primary start-quiz-btn">Start Quiz</button>
            `;
            quizSelectionGrid.appendChild(quizCard);
        });

        // Handle URL parameter for direct quiz start
        const urlParams = new URLSearchParams(window.location.search);
        const quizIdFromUrl = urlParams.get('quizId');
        if (quizIdFromUrl) {
            const targetQuiz = quizzes.find(q => q.id === quizIdFromUrl);
            if (targetQuiz) {
                selectQuiz(targetQuiz);
            }
        }
    };

    // --- Start Quiz Logic ---
    const selectQuiz = (quiz) => {
        selectedQuiz = quiz;
        currentQuestionIndex = 0;
        userAnswers = Array(selectedQuiz.questions.length).fill(null); // Initialize user answers
        quizSelectionGrid.style.display = 'none';
        quizResults.style.display = 'none';
        
        currentQuizTitle.textContent = selectedQuiz.title;
        quizContainer.style.display = 'block';
        
        renderQuestion();
        updateNavigationButtons();
    };

    // Event listener for quiz card clicks via event delegation
    if (quizSelectionGrid) {
        quizSelectionGrid.addEventListener('click', (event) => {
            const card = event.target.closest('.quiz-card');
            if (card && event.target.classList.contains('start-quiz-btn')) { // Only respond to button click
                const quizId = card.getAttribute('data-quiz-id');
                const quiz = quizzes.find(q => q.id === quizId);
                if (quiz) {
                    selectQuiz(quiz);
                }
            }
        });
    }

    // --- Question Rendering ---
    const renderQuestion = () => {
        if (!selectedQuiz || currentQuestionIndex >= selectedQuiz.questions.length) {
            return; // Should not happen if logic is correct
        }

        const questionData = selectedQuiz.questions[currentQuestionIndex];
        questionDisplay.innerHTML = `
            <h3>Question ${currentQuestionIndex + 1} of ${selectedQuiz.questions.length}:</h3>
            <p>${questionData.question}</p>
            <div class="options-grid">
                ${questionData.options.map((option, index) => `
                    <button class="option-box" data-option-index="${index}" role="radio" aria-checked="${userAnswers[currentQuestionIndex] === option ? 'true' : 'false'}">
                        ${option}
                    </button>
                `).join('')}
            </div>
            ${userAnswers[currentQuestionIndex] !== null ? `<div class="selection-indicator">Selected: ${userAnswers[currentQuestionIndex]}</div>` : ''}
        `;

        // Add 'selected' class if an answer was previously chosen
        const optionBoxes = questionDisplay.querySelectorAll('.option-box');
        optionBoxes.forEach(box => {
            if (userAnswers[currentQuestionIndex] === box.textContent.trim()) {
                box.classList.add('selected');
            }
            box.addEventListener('click', () => selectOption(box));
        });
    };

    // --- Option Selection ---
    const selectOption = (selectedBox) => {
        const optionBoxes = questionDisplay.querySelectorAll('.option-box');
        optionBoxes.forEach(box => {
            box.classList.remove('selected');
            box.setAttribute('aria-checked', 'false');
        });
        selectedBox.classList.add('selected');
        selectedBox.setAttribute('aria-checked', 'true');
        userAnswers[currentQuestionIndex] = selectedBox.textContent.trim();
        updateNavigationButtons(); // Enable/disable next if an answer is selected
    };

    // --- Navigation Buttons ---
    const updateNavigationButtons = () => {
        prevBtn.style.display = currentQuestionIndex > 0 ? 'inline-block' : 'none';
        nextBtn.style.display = currentQuestionIndex < selectedQuiz.questions.length - 1 ? 'inline-block' : 'none';
        submitBtn.style.display = currentQuestionIndex === selectedQuiz.questions.length - 1 && userAnswers[currentQuestionIndex] !== null ? 'inline-block' : 'none';

        // Disable next button if no answer selected for current question, unless it's the last question already with a selection
        if (currentQuestionIndex < selectedQuiz.questions.length - 1) {
            if (userAnswers[currentQuestionIndex] === null) {
                nextBtn.disabled = true;
                nextBtn.classList.add('btn-secondary');
                nextBtn.classList.remove('btn-primary');
            } else {
                nextBtn.disabled = false;
                nextBtn.classList.add('btn-primary');
                nextBtn.classList.remove('btn-secondary');
            }
        }
    };

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                renderQuestion();
                updateNavigationButtons();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < selectedQuiz.questions.length - 1 && userAnswers[currentQuestionIndex] !== null) {
                currentQuestionIndex++;
                renderQuestion();
                updateNavigationButtons();
            }
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', handleSubmitQuiz);
    }

    // --- Submit Quiz & Display Results ---
    function handleSubmitQuiz() {
        if (userAnswers[currentQuestionIndex] === null && selectedQuiz.questions[currentQuestionIndex]) {
            alert('Please select an answer for the current question before submitting!');
            return;
        }

        let score = 0;
        selectedQuiz.questions.forEach((question, index) => {
            if (userAnswers[index] === question.answer) {
                score++;
            }
        });

        quizContainer.style.display = 'none';
        quizResults.style.display = 'block';

        scoreDisplay.textContent = score;
        totalQuestionsDisplay.textContent = selectedQuiz.questions.length;

        if (score === selectedQuiz.questions.length) {
            resultsMessage.textContent = 'Excellent! You\'re a CyberShield Master!';
            resultsMessage.style.color = 'var(--color-success)';
        } else if (score >= selectedQuiz.questions.length / 2) {
            resultsMessage.textContent = 'Good effort! You\'re on your way to becoming cyber secure.';
            resultsMessage.style.color = 'var(--color-primary)';
        } else {
            resultsMessage.textContent = 'Keep learning! Review the modules and try again.';
            resultsMessage.style.color = 'var(--color-danger)';
        }

        reviewAnswersBtn.style.display = 'inline-block';
        renderReviewAnswers();
    }

    // --- Review Answers ---
    const renderReviewAnswers = () => {
        answersReview.innerHTML = ''; // Clear previous review
        selectedQuiz.questions.forEach((question, index) => {
            const reviewItem = document.createElement('div');
            reviewItem.classList.add('question-review');
            
            const userAnswer = userAnswers[index];
            const correctAnswer = question.answer;
            const isCorrect = userAnswer === correctAnswer;

            reviewItem.innerHTML = `
                <h4>Question ${index + 1}: ${question.question}</h4>
                <div class="options-review">
                    ${question.options.map(option => `
                        <p class="option-review ${option === correctAnswer ? 'correct-answer' : ''} ${option === userAnswer && !isCorrect ? 'incorrect' : ''}">
                            ${option === correctAnswer ? '✔️ ' : ''}
                            ${option === userAnswer && option !== correctAnswer ? '❌ ' : ''}
                            ${option}
                            ${option === userAnswer ? ' (Your Answer)' : ''}
                        </p>
                    `).join('')}
                </div>
                ${!isCorrect ? `<p class="explanation"><strong>Explanation:</strong> ${question.explanation}</p>` : ''}
            `;
            answersReview.appendChild(reviewItem);
        });
    };

    if (reviewAnswersBtn) {
        reviewAnswersBtn.addEventListener('click', () => {
            answersReview.style.display = answersReview.style.display === 'none' ? 'block' : 'none';
            reviewAnswersBtn.textContent = answersReview.style.display === 'none' ? 'Review Answers' : 'Hide Review';
        });
    }

    // Initialize quiz selection grid when page loads
    if (quizSelectionGrid) {
        renderQuizSelection();
    }
});