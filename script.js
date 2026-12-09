
function toggleTheme() {
  document.body.classList.toggle("dark");

  const button = document.querySelector(".theme-btn");

  if (document.body.classList.contains("dark")) {
    button.textContent = "☀️";
  } else {
    button.textContent = "🌙";
  }
}

// Maths chapters
const mathsChapters = [
  "1. वास्तविक संख्याएँ",
  "2. बहुपद",
  "3. दो चरों वाले रैखिक समीकरण युग्म",
  "4. द्विघात समीकरण",
  "5. समांतर श्रेढ़ियाँ",
  "6. त्रिभुज",
  "7. निर्देशांक ज्यामिति",
  "8. त्रिकोणमिति का परिचय",
  "9. त्रिकोणमिति के कुछ अनुप्रयोग",
  "10. वृत्त",
  "11. रचनाएँ",
  "12. वृत्तों से संबंधित क्षेत्रफल",
  "13. पृष्ठीय क्षेत्रफल और आयतन",
  "14. सांख्यिकी",
  "15. प्रायिकता"
];

// Science chapters
const scienceChapters = [
  "1. रासायनिक अभिक्रियाएँ एवं समीकरण",
  "2. अम्ल, क्षारक एवं लवण",
  "3. धातु एवं अधातु",
  "4. कार्बन एवं उसके यौगिक",
  "5. तत्वों का आवर्त वर्गीकरण",
  "6. जैव प्रक्रम",
  "7. नियंत्रण एवं समन्वय",
  "8. जीव जनन कैसे करते हैं",
  "9. आनुवंशिकता",
  "10. प्रकाश - परावर्तन तथा अपवर्तन",
  "11. मानव नेत्र तथा रंग-बिरंगा संसार",
  "12. विद्युत",
  "13. विद्युत धारा के चुंबकीय प्रभाव",
  "14. ऊर्जा के स्रोत",
  "15. हमारा पर्यावरण"
];

function showChapters(id, chapters) {
  const container = document.getElementById(id);

  if (!container) return;

  container.innerHTML = chapters.map(chapter => `
    <div class="chapter">
      📘 ${chapter}
      <p>Notes और अभ्यास सामग्री जल्द उपलब्ध होगी।</p>
    </div>
  `).join("");
}

showChapters("mathChapters", mathsChapters);
showChapters("scienceChapters", scienceChapters);

// Search chapters
function setupSearch(inputId, containerId) {
  const input = document.getElementById(inputId);
  const container = document.getElementById(containerId);

  if (!input || !container) return;

  input.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    container.querySelectorAll(".chapter").forEach(item => {
      item.style.display = item.textContent
        .toLowerCase()
        .includes(searchText) ? "block" : "none";
    });
  });
}

setupSearch("mathSearch", "mathChapters");
setupSearch("scienceSearch", "scienceChapters");

// Simple quiz
const quizQuestions = [
  {
    question: "त्रिभुज का क्षेत्रफल क्या होता है?",
    options: [
      "आधार × ऊँचाई",
      "1/2 × आधार × ऊँचाई",
      "2 × आधार",
      "आधार + ऊँचाई"
    ],
    answer: 1
  },
  {
    question: "पानी का रासायनिक सूत्र क्या है?",
    options: ["CO2", "O2", "H2O", "NaCl"],
    answer: 2
  },
  {
    question: "प्रायिकता का मान किसके बीच होता है?",
    options: ["0 और 1", "1 और 2", "0 और 10", "2 और 5"],
    answer: 0
  }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  const box = document.querySelector(".quiz-box");

  if (!box) return;

  if (currentQuestion >= quizQuestions.length) {
    box.innerHTML = `
      <h3>Quiz पूरा हुआ! 🎉</h3>
      <p>तुम्हारा स्कोर: ${score}/${quizQuestions.length}</p>
      <button onclick="startQuiz()">फिर से खेलें</button>
    `;
    return;
  }

  const q = quizQuestions[currentQuestion];

  box.innerHTML = `
    <h3>${q.question}</h3>
    ${q.options.map((option, index) => `
      <button class="quiz-option" onclick="checkAnswer(${index})">
        ${option}
      </button>
    `).join("<br><br>")}
    <p>प्रश्न ${currentQuestion + 1}/${quizQuestions.length}</p>
  `;
}

function checkAnswer(selected) {
  if (selected === quizQuestions[currentQuestion].answer) {
    score++;
    alert("सही जवाब! 🎉");
  } else {
    alert("गलत जवाब। अगली बार कोशिश करना!");
  }

  currentQuestion++;
  showQuestion();
}

document.addEventListener("DOMContentLoaded", function () {
  const quizBox = document.querySelector(".quiz-box");

  if (quizBox) {
    quizBox.innerHTML = `
      <h3>अपना ज्ञान जाँचें</h3>
      <p>छोटा सा Class 10 Quiz खेलें।</p>
      <button onclick="startQuiz()">Start Quiz</button>
    `;
  }
});
