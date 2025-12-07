const questions = [
    {
        question: "HTML stand for ?",
        answers: [
            { Text: "Hyper Text Markup Language", correct: true },
            { Text: "Hyper Text Machine Language", correct: false },
            { Text: "Hyper Test Mark Language", correct: false },
            { Text: "Hyper Text Magic Line", correct: false },
        ]
    },
    {
        question: "Which of the following JavaScript methods does NOT mutate the original array?",
        answers: [
            { Text: "splice()", correct: true },
            { Text: "slice()", correct: false },
            { Text: "pop()", correct: false },
            { Text: "shift()", correct: false },
        ]
    },
    {
        question: "In HTML, which element is semantic?",
        answers: [
            { Text: "div", correct: true },
            { Text: "span", correct: false },
            { Text: "section", correct: false },
            { Text: "b", correct: false },
        ]
    },
    {
        question: "CSS stands for?",
        answers: [
            { Text: "Cascading Style Sheets", correct: true },
            { Text: "Creative Style System", correct: false },
            { Text: "Computer Style Sheet", correct: false },
            { Text: "Colourful Style Sheet", correct: false },
        ]
    },
    {
        question: "Which property changes the text color in CSS?",
        answers: [
            { Text: "color", correct: true },
            { Text: "text-color", correct: false },
            { Text: "font-color", correct: false },
            { Text: "bg-color", correct: false },
        ]
    },
    {
        question: "JavaScript is a ______ language?",
        answers: [
            { Text: "Scripting", correct: true },
            { Text: "Markup", correct: false },
            { Text: "Styling", correct: false },
            { Text: "Database", correct: false },
        ]
    },
    {
        question: "Inside which HTML tag do we write JavaScript?",
        answers: [
            { Text: "script", correct: true },
            { Text: "javascript", correct: false },
            { Text: "js", correct: false },
            { Text: "code", correct: false },
        ]
    },
    {
        question: "Which method is used to print something in console?",
        answers: [
            { Text: "console.log()", correct: true },
            { Text: "log.console()", correct: false },
            { Text: "print()", correct: false },
            { Text: "document.log()", correct: false },
        ]
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: [
            { Text: "//", correct: true },
            { Text: "#", correct: false },
            { Text: "!-- --", correct: false },
            { Text: "@@", correct: false },
        ]
    },
    {
        question: "Which HTML tag is used to make text bold?",
        answers: [
            { Text: "b", correct: true },
            { Text: "strong", correct: false },
            { Text: "bold", correct: false },
            { Text: "bb", correct: false },
        ]
    },
    {
        question: "Which CSS property is used for background color?",
        answers: [
            { Text: "background-color", correct: true },
            { Text: "color-bg", correct: false },
            { Text: "bg", correct: false },
            { Text: "background", correct: false },
        ]
    },
    {
        question: "Which function is used to convert string to integer in JS?",
        answers: [
            { Text: "parseInt()", correct: true },
            { Text: "int()", correct: false },
            { Text: "toInt()", correct: false },
            { Text: "convert()", correct: false },
        ]
    },
    {
        question: "Which HTML tag is used for a numbered list?",
        answers: [
            { Text: "ol", correct: true },
            { Text: "ul", correct: false },
            { Text: "li", correct: false },
            { Text: "list", correct: false },
        ]
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answers: [
            { Text: "var", correct: true },
            { Text: "int", correct: false },
            { Text: "string", correct: false },
            { Text: "declare", correct: false },
        ]
    },
    {
        question: "Which tag is used to create a hyperlink?",
        answers: [
            { Text: "a", correct: true },
            { Text: "link", correct: false },
            { Text: "href", correct: false },
            { Text: "url", correct: false },
        ]
    }
];


let questionElemnet = document.getElementById("question");
let answerButtons = document.getElementById("answer-button");
let nextButton = document.getElementById("Next-btn")

let currentQuestionIndex = 0 ;
let score = 0 ;

function startQuiz(){

     currentQuestionIndex = 0 ;
    score = 0 ;
    nextButton.innerHTML = "Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion = questions [currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElemnet.innerHTML = questionNo +  ". " + currentQuestion.question;


    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.Text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct ;
        }
        button.addEventListener("click",selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
            answerButtons.removeChild(answerButtons.firstChild);
    }
}


function selectAnswer(e){
        const selectedBtn = e.target;
        const isCorrect = selectedBtn.dataset.correct === "true";
        if(isCorrect){
            selectedBtn.classList.add("correct");
            score++;
        }else{
            selectedBtn.classList.add("incorrect");
        }

        Array.from(answerButtons.children).forEach(button => {
            if(button.dataset.correct === "true"){
                button.classList.add("correct");

            }
            button.disabled = "true";
        });
        nextButton.style.display ="block";
}


function showScore(){
    resetState();
    questionElemnet.innerHTML= `Your Scored ${score} Out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display ="block";
}


function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})


startQuiz();