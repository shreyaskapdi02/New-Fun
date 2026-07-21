const quizData = [
    { q: "What is the most dangerous weapon in an Indian household?", options: ["Sword", "Gun", "Flying Chappal", "Baseball Bat"], ans: "Flying Chappal" },
    { q: "What does 'I am 5 mins away' actually mean in friend language?", options: ["I am parking my car", "I am stuck in traffic", "I haven't even taken a bath yet", "I am walking towards you"], ans: "I haven't even taken a bath yet" },
    { q: "What is the fastest moving object on earth?", options: ["Light", "Cheetah", "A Bullet", "Mom's hand when you drop a glass"], ans: "Mom's hand when you drop a glass" },
    { q: "What is the national food of a Hosteler / Bachelor?", options: ["Pizza", "Dal Makhani", "Maggi", "Burger"], ans: "Maggi" },
    { q: "What happens exactly when you decide to study for 5 minutes?", options: ["You become Einstein", "You take a 5-hour phone break", "You finish the syllabus", "You feel very focused"], ans: "You take a 5-hour phone break" },
    { q: "What is the primary purpose of a sibling?", options: ["To support you", "To steal your phone charger", "To give good advice", "To help in chores"], ans: "To steal your phone charger" },
    { q: "What is the universal way to fix any electronic item in India?", options: ["Read the manual", "Call a mechanic", "Give it a tight slap (Thappad)", "Throw it away"], ans: "Give it a tight slap (Thappad)" },
    { q: "What is a treadmill mostly used for at home?", options: ["Running daily", "Showoff", "Drying wet clothes", "Training for Olympics"], ans: "Drying wet clothes" },
    { q: "What is the hardest thing to do in the world?", options: ["Rocket Science", "Climbing Mount Everest", "Disconnecting a call with relatives (Aur batao...)", "Time Travel"], ans: "Disconnecting a call with relatives (Aur batao...)" },
    { q: "What is a freelancer's biggest enemy?", options: ["Taxes", "Slow Internet", "Client saying 'We will pay you in Exposure'", "Lack of sleep"], ans: "Client saying 'We will pay you in Exposure'" },
    { q: "How do you know a pen is definitely yours in school/college?", options: ["It has your name tag", "It is very expensive", "You have chewed its cap", "It writes in blue"], ans: "You have chewed its cap" },
    { q: "What is the most common Wi-Fi password format?", options: ["12345678", "iloveyou", "password", "admin123"], ans: "12345678" },
    { q: "What does your project/code do when your boss is watching?", options: ["Runs perfectly", "Gets you a promotion", "Stops working completely", "Upgrades itself"], ans: "Stops working completely" },
    { q: "What do Indian Moms save the most with extreme care?", options: ["Money", "Gold Jewelry", "Polythene ke andar polythene", "Electricity"], ans: "Polythene ke andar polythene" },
    { q: "What is the most demanded thing at a wedding buffet?", options: ["The Groom", "The Bride", "Paneer ki Sabzi", "The DJ"], ans: "Paneer ki Sabzi" }
];

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; 
let selectedOption = null;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const progressText = document.getElementById("progress");

const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const scoreText = document.getElementById("score-text");
const reviewContainer = document.getElementById("review-container");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
    selectedOption = null;
    nextBtn.disabled = true;
    nextBtn.innerText = currentQuestionIndex === quizData.length - 1 ? "Submit Quiz!" : "Next Pls!";
    
    const currentQ = quizData[currentQuestionIndex];
    questionText.innerText = currentQ.q;
    progressText.innerText = `Question ${currentQuestionIndex + 1} / ${quizData.length}`;
    
    optionsContainer.innerHTML = "";
    
    currentQ.options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.classList.add("option-btn");
        btn.onclick = () => selectOption(btn, option);
        optionsContainer.appendChild(btn);
    });
}

function selectOption(btn, option) {
    const allBtns = optionsContainer.querySelectorAll(".option-btn");
    allBtns.forEach(b => b.classList.remove("selected"));
    
    btn.classList.add("selected");
    selectedOption = option;
    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
    const currentQ = quizData[currentQuestionIndex];
    
    userAnswers.push({
        question: currentQ.q,
        userAns: selectedOption,
        correctAns: currentQ.ans
    });

    if (selectedOption === currentQ.ans) {
        score++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    quizBox.style.display = "none";
    resultBox.style.display = "block";
    
    // 👇 YAHAN PAR 3D CLASS (result-msg-3d) ADD KI GAYI HAI 👇
    let customMessage = "";
    if (score >= 10) {
        customMessage = `
        <div class="result-msg-3d" style="background: #7bed9f;">
            <h3 style="color: #2f3542; font-family: 'Chewy', cursive; font-size: 28px; margin: 0;">
                Aapka Brain is Good! Ekdam pro-level chal raha hai! 😎🧠✨🔥
            </h3>
        </div>`;
    } else {
        customMessage = `
        <div class="result-msg-3d" style="background: #ff6b6b;">
            <h3 style="color: #fff; font-family: 'Chewy', cursive; font-size: 28px; margin: 0;">
                Oops! Dimaag ka software crash ho gaya, render hone mein hang ho gaya! 🤪🤡🤦‍♂️
            </h3>
        </div>`;
    }

    scoreText.innerHTML = `Your Comedy Score: <span style="color:#e15f41; font-size:35px">${score} / ${quizData.length}</span> ${customMessage}`;

    if (score === quizData.length) {
        reviewContainer.innerHTML = "<h3 style='color: #009432; font-family: Chewy, cursive; font-size: 25px; margin-top: 25px;'>Wah Bhai Wah! Perfect Score! 😂🏆</h3><p>Aap toh legend nikle!</p>";
        return;
    }

    let reviewHTML = "<h4 style='font-family: Chewy, cursive; font-size: 22px; color: #333; margin-top: 30px;'>Galat Jawaab! (Reality Check 👇)</h4>";
    
    userAnswers.forEach((item) => {
        if (item.userAns !== item.correctAns) {
            reviewHTML += `
            <div class="review-box">
                <p style="margin-top:0;"><strong>Q: ${item.question}</strong></p>
                <p>Aapka Faltu Answer: <span class="wrong-ans">${item.userAns}</span></p>
                <p>Asli Sach (Real Answer): <span class="right-ans">${item.correctAns}</span></p>
            </div>
            `;
        }
    });

    reviewContainer.innerHTML = reviewHTML;
}

if (restartBtn) {
    restartBtn.addEventListener("click", () => {
        location.reload();
    });
}

loadQuestion();