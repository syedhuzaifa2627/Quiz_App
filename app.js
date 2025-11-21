
var quizData = [
    {
        question: "Which language runs in a web browser?",
        answers: [
            { text: "Java", correct: false },
            { text: "C", correct: false },
            { text: "Python", correct: false },
            { text: "JavaScript", correct: true }
        ]
    },
    {
        question: "Which keyword declares a variable in JS?",
        answers: [
            { text: "Var", correct: false },
            { text: "Let", correct: false },
            { text: "Const", correct: false },
            { text: "All of the above", correct: true }
        ]
    },
    {
        question: "Which method joins all elements of an array into a string?",
        answers: [
            { text: "join()", correct: true },
            { text: "concat()", correct: false },
            { text: "split()", correct: false },
            { text: "toString()", correct: false }
        ]
    },
    {
        question: "Which of these is used to handle asynchronous operations in JS?",
        answers: [
            { text: "Promises", correct: true },
            { text: "Loops", correct: false },
            { text: "Variables", correct: false },
            { text: "Objects", correct: false }
        ]
    },
    {
        question: "Which of the following is used to create an object in JS?",
        answers: [
            { text: "{}", correct: true },
            { text: "[]", correct: false },
            { text: "()", correct: false },
            { text: "<>", correct: false }
        ]
    },
    {
        question: "Which array method creates a new array with the results of calling a function on every element?",
        answers: [
            { text: "map()", correct: true },
            { text: "filter()", correct: false },
            { text: "reduce()", correct: false },
            { text: "forEach()", correct: false }
        ]
    },
    {
        question: "Which keyword is used to refer to the current object inside a method?",
        answers: [
            { text: "self", correct: false },
            { text: "this", correct: true },
            { text: "me", correct: false },
            { text: "current", correct: false }
        ]
    },
    {
        question: "Which of the following is NOT falsy in JS?",
        answers: [
            { text: "0", correct: false },
            { text: "''", correct: false },
            { text: "null", correct: false },
            { text: "{}", correct: true }
        ]
    },
    {
        question: "Which data type is used to store true or false values?",
        answers: [
            { text: "String", correct: false },
            { text: "Boolean", correct: true },
            { text: "Number", correct: false },
            { text: "Object", correct: false }
        ]
    },
    {
        question: "What is the output of `typeof NaN`?",
        answers: [
            { text: "'number'", correct: true },
            { text: "'NaN'", correct: false },
            { text: "'undefined'", correct: false },
            { text: "'object'", correct: false }
        ]
    },
    {
        question: "Which symbol is used for single-line comments in JS?",
        answers: [
            { text: "//", correct: true },
            { text: "/* */", correct: false },
            { text: "#", correct: false },
            { text: "<!-- -->", correct: false }
        ]
    },
    {
        question: "Which method converts a JSON string into a JavaScript object?",
        answers: [
            { text: "JSON.stringify()", correct: false },
            { text: "JSON.parse()", correct: true },
            { text: "JSON.toObject()", correct: false },
            { text: "JSON.objectify()", correct: false }
        ]
    },
    {
        question: "How do you create a function in JS?",
        answers: [
            { text: "function myFunc() {}", correct: true },
            { text: "func myFunc() {}", correct: false },
            { text: "def myFunc() {}", correct: false },
            { text: "function:myFunc() {}", correct: false }
        ]
    },
    {
        question: "Which of the following is NOT a primitive data type in JS?",
        answers: [
            { text: "String", correct: false },
            { text: "Number", correct: false },
            { text: "Object", correct: true },
            { text: "Boolean", correct: false }
        ]
    },
    {
        question: "Which operator is used for strict equality comparison in JS?",
        answers: [
            { text: "==", correct: false },
            { text: "===", correct: true },
            { text: "=", correct: false },
            { text: "!=", correct: false }
        ]
    },
    {
        question: "Which method adds an element to the end of an array?",
        answers: [
            { text: "push()", correct: true },
            { text: "pop()", correct: false },
            { text: "shift()", correct: false },
            { text: "unshift()", correct: false }
        ]
    },
    {
        question: "What is the output of 2 + '2'?",
        answers: [
            { text: "4", correct: false },
            { text: "'22'", correct: true },
            { text: "NaN", correct: false },
            { text: "undefined", correct: false }
        ]
    },
    {
        question: "Which method removes the last element from an array?",
        answers: [
            { text: "push()", correct: false },
            { text: "pop()", correct: true },
            { text: "shift()", correct: false },
            { text: "unshift()", correct: false }
        ]
    }
]


var currentIndex = 0
var score = 0

var startScreen = document.querySelector(".start")
var mainQuizContainer = document.querySelector(".main")
var resultScreen = document.querySelector(".end")
var scoreText = document.getElementById("score")

function showQuestion() {
    if (currentIndex < quizData.length) {
        var obj = quizData[currentIndex]

        // console.log(obj)

    
        mainQuizContainer.innerHTML =
            "<div class='quiz-container'>" +
                "<h3>Question " + (currentIndex + 1) + " of " + quizData.length + "</h3>" +
                "<h2>" + obj.question + "</h2>" +
                "<div class='answer-buttons'>" +
                    "<button onclick='checkAnswer(this)' class='btn'>" + obj.answers[0].text + "</button>" +
                    "<button onclick='checkAnswer(this)' class='btn'>" + obj.answers[1].text + "</button>" +
                    "<button onclick='checkAnswer(this)' class='btn'>" + obj.answers[2].text + "</button>" +
                    "<button onclick='checkAnswer(this)' class='btn'>" + obj.answers[3].text + "</button>" +
                "</div>" +
            "</div>"

    } else {
        showResult()
    }
}

function startQuiz() {
    currentIndex = 0
    score = 0
    startScreen.classList.add("hidden")
    mainQuizContainer.classList.remove("hidden")
    showQuestion();
}

function checkAnswer(button) {
    var obj = quizData[currentIndex]
    var correctAnswerText = ""

   // console.log(button)

    
    for (var i = 0; i < obj.answers.length; i++) {
        if (obj.answers[i].correct) {
            correctAnswerText = obj.answers[i].text
            break
        }
    }


    if (button.innerHTML === correctAnswerText) {
        // console.log(button)
        button.style.backgroundColor = "green"
        button.style.color = "white"
        score++
    } else {
        button.style.backgroundColor = "red"
        button.style.color = "white"
    }

    
    var allBtns = mainQuizContainer.querySelectorAll(".btn")
   // console.log(allBtns)
    for (var i = 0; i < allBtns.length; i++) {
        allBtns[i].disabled = true
        if (allBtns[i].innerHTML === correctAnswerText) {
            allBtns[i].style.backgroundColor = "green"
            allBtns[i].style.color = "white"
        }
        // console.log(allBtns[i].innerHTML)
    }

    currentIndex++

   
    setTimeout(showQuestion, 500)
}


function restartQuiz() {
    currentIndex = 0
    score = 0
    resultScreen.classList.add("hidden")
    mainQuizContainer.classList.remove("hidden")
    showQuestion()
}


function showResult() {
    mainQuizContainer.classList.add("hidden")
    resultScreen.classList.remove("hidden")
    scoreText.innerHTML = "You scored " + score + " out of " + quizData.length

    // console.log(scoreText)
}
