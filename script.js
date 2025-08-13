const questions = [
	{
		question: "What is the primary goal of KodeCamp 5.0?",
		options: [
			"To learn cooking skills",
			"To train participants in tech skills",
			"To provide sports training",
			"To organize music events",
		],
		answer: "To train participants in tech skills",
	},
	{
		question: "Which of the following is NOT a track in KodeCamp 5.0?",
		options: [
			"Frontend Development",
			"Backend Development",
			"Fashion Design",
			"Product Design",
		],
		answer: "Fashion Design",
	},
	{
		question: "How long does the KodeCamp 5.0 program typically run?",
		options: ["1 week", "4 weeks", "12 weeks", "1 year"],
		answer: "12 weeks",
	},
	{
		question: "Which platform is commonly used for KodeCamp 5.0 communication?",
		options: ["Slack", "Telegram", "WhatsApp", "Discord"],
		answer: "Slack",
	},
	{
		question: "What is the primary learning method in KodeCamp 5.0?",
		options: [
			"Self-paced only",
			"Mentorship and project-based learning",
			"Watching movies",
			"Playing games",
		],
		answer: "Mentorship and project-based learning",
	},
	{
		question:
			"What do participants typically build at the end of KodeCamp 5.0?",
		options: [
			"A personal portfolio or project",
			"A music album",
			"A book",
			"A sports plan",
		],
		answer: "A personal portfolio or project",
	},
	{
		question: "Which of these is essential for participating in KodeCamp 5.0?",
		options: [
			"Owning a laptop",
			"Owning a car",
			"Owning a camera",
			"Owning a cooking pot",
		],
		answer: "Owning a laptop",
	},
	{
		question: "Which skill is taught in the Frontend track?",
		options: ["HTML, CSS, JavaScript", "Carpentry", "Accounting", "Catering"],
		answer: "HTML, CSS, JavaScript",
	},
	{
		question: "What is the role of mentors in KodeCamp 5.0?",
		options: [
			"To grade only",
			"To guide and support learners",
			"To cook meals",
			"To design clothes",
		],
		answer: "To guide and support learners",
	},
	{
		question:
			"Which of these is a backend programming language taught in KodeCamp?",
		options: ["Python", "French", "Spanish", "German"],
		answer: "Python",
	},
	{
		question: "What does KodeCamp emphasize the most?",
		options: ["Practical projects", "Singing", "Sleeping", "Farming"],
		answer: "Practical projects",
	},
	{
		question: "Which track involves creating user interfaces?",
		options: [
			"Frontend Development",
			"Backend Development",
			"Cybersecurity",
			"Cloud Computing",
		],
		answer: "Frontend Development",
	},
	{
		question: "What kind of event is held at the end of KodeCamp?",
		options: [
			"Hackathon or Demo Day",
			"Fashion Parade",
			"Cooking Contest",
			"Sports Tournament",
		],
		answer: "Hackathon or Demo Day",
	},
	{
		question: "Which of these is a collaborative tool used in KodeCamp?",
		options: ["GitHub", "Typewriter", "Paint", "Radio"],
		answer: "GitHub",
	},
	{
		question: "What is a common benefit for KodeCamp graduates?",
		options: [
			"Better job opportunities",
			"Free vacation trips",
			"Free meals for a year",
			"A pet dog",
		],
		answer: "Better job opportunities",
	},
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEls = [
	document.getElementById("optionA"),
	document.getElementById("optionB"),
	document.getElementById("optionC"),
	document.getElementById("optionD"),
];
const messageEl = document.getElementById("message");
const scoreEl = document.getElementById("score");

function loadQuestion() {
	const current = questions[currentQuestionIndex];
	questionEl.textContent = current.question;
	optionsEls.forEach((el, index) => {
		el.textContent = current.options[index];
		el.className = "option";
		el.onclick = () => checkAnswer(el.textContent);
	});
	messageEl.textContent = "";
}

function checkAnswer(selected) {
	const current = questions[currentQuestionIndex];
	const correctAnswer = current.answer;

	if (selected === correctAnswer) {
		score++;
		messageEl.textContent = "✅ Correct!";
		highlightOption(correctAnswer, true);
	} else {
		messageEl.textContent = "❌ Wrong!";
		highlightOption(selected, false);
		highlightOption(correctAnswer, true);
	}

	scoreEl.textContent = score;

	setTimeout(() => {
		currentQuestionIndex++;
		if (currentQuestionIndex < questions.length) {
			loadQuestion();
		} else {
			endQuiz();
		}
	}, 1500);
}

function highlightOption(answer, isCorrect) {
	const option = optionsEls.find((el) => el.textContent === answer);
	if (option) {
		option.classList.add(isCorrect ? "correct" : "wrong");
	}
}

function endQuiz() {
	questionEl.textContent = "🎉 Quiz Completed!";
	document.querySelector(".options").innerHTML = "";
	messageEl.textContent = `Your final score is ${score} / ${questions.length}`;
}

loadQuestion();
