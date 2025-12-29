
        // Quiz questions database
        const quizQuestions = [
            {
                question: "Which programming language is primarily used for adding interactivity to web pages?",
                options: ["HTML", "CSS", "JavaScript", "Python"],
                correctAnswer: 2,
                explanation: "JavaScript is the primary language for adding interactivity to web pages, while HTML structures content and CSS styles it."
            },
            {
                question: "What does CSS stand for?",
                options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Sheets"],
                correctAnswer: 2,
                explanation: "CSS stands for Cascading Style Sheets, which is used to style and layout web pages."
            },
            {
                question: "Which of the following is NOT a JavaScript data type?",
                options: ["String", "Boolean", "Float", "Undefined"],
                correctAnswer: 2,
                explanation: "Float is not a separate JavaScript data type. JavaScript has Number which includes both integers and floating-point numbers."
            },
            {
                question: "What is the purpose of the 'alt' attribute in an HTML image tag?",
                options: [
                    "To add a title to the image",
                    "To specify alternative text for screen readers",
                    "To set the image alignment",
                    "To define the image source"
                ],
                correctAnswer: 1,
                explanation: "The 'alt' attribute provides alternative text for an image, which is read by screen readers and displayed if the image fails to load."
            },
            {
                question: "Which method is used to add an element to the end of an array in JavaScript?",
                options: ["push()", "pop()", "shift()", "unshift()"],
                correctAnswer: 0,
                explanation: "The push() method adds one or more elements to the end of an array and returns the new length of the array."
            },
            {
                question: "What does the 'flex' in CSS Flexbox stand for?",
                options: ["Flexible", "Flexbox", "Flowing", "Fluid"],
                correctAnswer: 0,
                explanation: "Flex stands for 'flexible' as Flexbox provides a flexible way to layout, align, and distribute space among items in a container."
            },
            {
                question: "Which symbol is used for single-line comments in JavaScript?",
                options: ["//", "/*", "#", "--"],
                correctAnswer: 0,
                explanation: "// is used for single-line comments in JavaScript. /* */ is used for multi-line comments."
            },
            {
                question: "What is the default position value in CSS?",
                options: ["static", "relative", "absolute", "fixed"],
                correctAnswer: 0,
                explanation: "The default position value in CSS is 'static', meaning the element is positioned according to the normal flow of the document."
            },
            {
                question: "Which HTML tag is used to link an external JavaScript file?",
                options: ["<script>", "<js>", "<javascript>", "<link>"],
                correctAnswer: 0,
                explanation: "The <script> tag is used to embed or reference an external JavaScript file in an HTML document."
            },
            {
                question: "What does API stand for in web development?",
                options: [
                    "Application Programming Interface",
                    "Advanced Programming Instruction",
                    "Application Process Integration",
                    "Automated Programming Interface"
                ],
                correctAnswer: 0,
                explanation: "API stands for Application Programming Interface, which allows different software applications to communicate with each other."
            }
        ];

        // Quiz state variables
        let currentQuestionIndex = 0;
        let score = 0;
        let userAnswers = [];
        let quizCompleted = false;

        // DOM elements
        const questionNumberEl = document.getElementById('questionNumber');
        const questionTextEl = document.getElementById('questionText');
        const optionsContainerEl = document.getElementById('optionsContainer');
        const feedbackContainerEl = document.getElementById('feedbackContainer');
        const feedbackTextEl = document.getElementById('feedbackText');
        const feedbackExplanationEl = document.getElementById('feedbackExplanation');
        const nextButtonEl = document.getElementById('nextButton');
        const restartButtonEl = document.getElementById('restartButton');
        const currentScoreEl = document.getElementById('currentScore');
        const progressBarEl = document.getElementById('progressBar');
        const questionScreenEl = document.getElementById('questionScreen');
        const resultsScreenEl = document.getElementById('resultsScreen');
        const finalScoreEl = document.getElementById('finalScore');
        const scoreMessageEl = document.getElementById('scoreMessage');
        const resultsDetailsEl = document.getElementById('resultsDetails');

        // Initialize the quiz
        function initQuiz() {
            currentQuestionIndex = 0;
            score = 0;
            userAnswers = [];
            quizCompleted = false;
            
            questionScreenEl.style.display = 'block';
            resultsScreenEl.classList.remove('show');
            
            updateScoreDisplay();
            loadQuestion(currentQuestionIndex);
            updateProgressBar();
            
            nextButtonEl.disabled = true;
            nextButtonEl.innerHTML = 'Next Question <i class="fas fa-arrow-right" style="margin-left: 8px;"></i>';
        }

        // Load a question
        function loadQuestion(index) {
            const question = quizQuestions[index];
            
            // Update question number and text
            questionNumberEl.textContent = `Question ${index + 1} of ${quizQuestions.length}`;
            questionTextEl.textContent = question.question;
            
            // Clear previous options
            optionsContainerEl.innerHTML = '';
            
            // Create option elements
            question.options.forEach((option, optionIndex) => {
                const optionElement = document.createElement('div');
                optionElement.classList.add('option');
                optionElement.dataset.index = optionIndex;
                
                // Add option letter (A, B, C, D)
                const optionLetter = document.createElement('div');
                optionLetter.classList.add('option-letter');
                optionLetter.textContent = String.fromCharCode(65 + optionIndex);
                
                // Add option text
                const optionText = document.createElement('div');
                optionText.classList.add('option-text');
                optionText.textContent = option;
                
                // Assemble option
                optionElement.appendChild(optionLetter);
                optionElement.appendChild(optionText);
                
                // Add click event
                optionElement.addEventListener('click', () => selectOption(optionElement, optionIndex));
                
                optionsContainerEl.appendChild(optionElement);
            });
            
            // Hide feedback container
            feedbackContainerEl.classList.remove('show');
        }

        // Handle option selection
        function selectOption(optionElement, selectedIndex) {
            // If quiz is completed or already answered this question, return
            if (quizCompleted || userAnswers[currentQuestionIndex] !== undefined) return;
            
            // Remove selected class from all options
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            optionElement.classList.add('selected');
            
            // Store user's answer
            userAnswers[currentQuestionIndex] = selectedIndex;
            
            // Check if answer is correct
            const isCorrect = selectedIndex === quizQuestions[currentQuestionIndex].correctAnswer;
            
            // Update score if correct
            if (isCorrect) {
                score++;
                updateScoreDisplay();
            }
            
            // Show feedback
            showFeedback(isCorrect, selectedIndex);
            
            // Enable next button
            nextButtonEl.disabled = false;
        }

        // Show feedback for the answer
        function showFeedback(isCorrect, selectedIndex) {
            const question = quizQuestions[currentQuestionIndex];
            const correctAnswerIndex = question.correctAnswer;
            
            // Mark correct and incorrect options
            document.querySelectorAll('.option').forEach((opt, index) => {
                if (index === correctAnswerIndex) {
                    opt.classList.add('correct');
                } else if (index === selectedIndex && !isCorrect) {
                    opt.classList.add('incorrect');
                }
            });
            
            // Set feedback text and style
            if (isCorrect) {
                feedbackContainerEl.className = 'feedback-container feedback-correct show';
                feedbackTextEl.textContent = "Correct! Well done.";
            } else {
                feedbackContainerEl.className = 'feedback-container feedback-incorrect show';
                feedbackTextEl.textContent = `Incorrect. The correct answer is: ${question.options[correctAnswerIndex]}`;
            }
            
            // Set explanation
            feedbackExplanationEl.textContent = question.explanation;
        }

        // Update score display
        function updateScoreDisplay() {
            currentScoreEl.textContent = score;
        }

        // Update progress bar
        function updateProgressBar() {
            const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
            progressBarEl.style.width = `${progress}%`;
        }

        // Load next question or show results
        function nextQuestion() {
            // If user hasn't answered current question, return
            if (userAnswers[currentQuestionIndex] === undefined && !quizCompleted) return;
            
            // Move to next question
            currentQuestionIndex++;
            
            // If there are more questions, load next one
            if (currentQuestionIndex < quizQuestions.length) {
                loadQuestion(currentQuestionIndex);
                updateProgressBar();
                nextButtonEl.disabled = true;
            } else {
                // No more questions, show results
                showResults();
            }
        }

        // Show quiz results
        function showResults() {
            quizCompleted = true;
            questionScreenEl.style.display = 'none';
            resultsScreenEl.classList.add('show');
            
            // Calculate final score
            const percentage = Math.round((score / quizQuestions.length) * 100);
            finalScoreEl.textContent = `${score}/${quizQuestions.length}`;
            
            // Set score message based on performance
            let message = "";
            if (percentage >= 90) {
                message = "Outstanding! You're a web development expert!";
            } else if (percentage >= 70) {
                message = "Great job! You have solid web development knowledge.";
            } else if (percentage >= 50) {
                message = "Good effort! Keep learning to improve your skills.";
            } else {
                message = "Keep practicing to improve your web development knowledge!";
            }
            scoreMessageEl.textContent = message;
            
            // Show detailed results
            resultsDetailsEl.innerHTML = '';
            quizQuestions.forEach((question, index) => {
                const resultItem = document.createElement('div');
                resultItem.classList.add('result-item');
                
                const questionText = document.createElement('div');
                questionText.classList.add('result-question');
                questionText.textContent = `Q${index + 1}: ${question.question}`;
                
                const status = document.createElement('div');
                status.classList.add('result-status');
                
                const userAnswer = userAnswers[index];
                const isCorrect = userAnswer === question.correctAnswer;
                
                if (isCorrect) {
                    status.classList.add('correct');
                    status.textContent = 'Correct';
                    status.innerHTML += ' <i class="fas fa-check"></i>';
                } else {
                    status.classList.add('incorrect');
                    status.textContent = 'Incorrect';
                    status.innerHTML += ' <i class="fas fa-times"></i>';
                }
                
                resultItem.appendChild(questionText);
                resultItem.appendChild(status);
                resultsDetailsEl.appendChild(resultItem);
            });
            
            // Change next button to restart button text
            nextButtonEl.innerHTML = 'Restart Quiz <i class="fas fa-redo" style="margin-left: 8px;"></i>';
        }

        // Event listeners
        nextButtonEl.addEventListener('click', function() {
            if (quizCompleted) {
                initQuiz();
            } else {
                nextQuestion();
            }
        });

        restartButtonEl.addEventListener('click', initQuiz);

        // Initialize the quiz when page loads
        document.addEventListener('DOMContentLoaded', initQuiz);
    