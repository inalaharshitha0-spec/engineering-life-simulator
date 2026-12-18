const dialogues = {

    exam: [
        "చదివింది గోరంత... రాయాల్సింది కొండంత! 😂",
        "బుక్ ఓపెన్ చేశా... నిద్ర ఆటోమేటిక్‌గా వచ్చింది! 😴",
        "ఏదో ఒకటి రాసేయ్ మామా... దేవుడున్నాడు! 🙏",
        "పాస్ అవ్వడం ముఖ్యం... టాపర్ అవ్వడం కాదు! 😂"
    ],

    semester: [
        "సిలబస్ చూస్తేనే సగం ప్రాణం పోయింది! 😭",
        "దేవుడా! ఈ ఒక్కసారి పాస్ చేయించు!",
        "చదివింది గుర్తులేదు... చదవనిది బాగా గుర్తుంది!",
        "రేపు ఎగ్జామ్ అంటావా? నాకిప్పుడే షాక్!"
    ],

    record: [
        "రికార్డ్ రాయడానికే ఒక సెమిస్టర్ అయిపోతుంది!",
        "సంతకం కోసం సార్ వెనకాల తిరగడం మా వంతు!",
        "రికార్డ్ పూర్తయింది... కానీ రేపు తీసుకురావడం మర్చిపోయా! 😂"
    ],

    viva: [
        "తెలుసు సార్... కానీ చెప్పడం రావట్లేదు! 😭",
        "Question విన్నాకే confidence పోయింది సార్!",
        "సార్, ఇంకో ప్రశ్న అడగండి... ఇది వద్దు!",
        "మైండ్ బ్లాంక్ అయిపోయింది సార్!"
    ],

    attendance: [
        "నా Attendance చూసి నాకే భయమేస్తోంది!",
        "కాలేజీకి రాకపోయినా attendance మాత్రం కావాలి! 😂",
        "75% కోసం పడే కష్టాలు ఎవరికీ రావద్దు!",
        "సార్ ఒక్కసారి consider చేయండి సార్! 🙏"
    ],

    assignment: [
        "Deadline దగ్గర పడితేనే creativity బయటకొస్తుంది!",
        "Sir, almost complete... అంటే ఇంకా start చేయలేదు! 😂",
        "రేపు submit చేస్తా సార్... పక్కా!",
        "Assignment కంటే excuse బాగా prepare చేశా!"
    ],

    project: [
        "పని చేసేది ఒకడు... పేరు వేసుకునేది ఐదుగురు!",
        "Group project అంటారు... పని మాత్రం నా మీద పడుతుంది!",
        "నాకు coding రాదు... కానీ suggestions బాగా ఇస్తా! 😂",
        "Teamwork అంటే అందరూ కలిసి ఒకడికి పని చెప్పడం!"
    ],

    college: [
        "చదువుకోవడానికి వచ్చామా... memories కోసం వచ్చామా! ❤️",
        "Canteen లోనే మా అసలైన attendance!",
        "Friends ఉంటే ప్రతి రోజు ఒక festival!",
        "బీటెక్ లైఫ్ అంటే మామూలుగా ఉండదు మామా! 😂"
    ]
};

let currentCategory = "";

function generate(category) {
    currentCategory = category;
    randomDialogue();
}

function randomDialogue() {

    if (!currentCategory) {
        currentCategory = "college";
    }

    const list = dialogues[currentCategory];

    const randomIndex = Math.floor(Math.random() * list.length);

    document.getElementById("title").innerText =
        "😂 Your Engineering Reality!";

    document.getElementById("dialogue").innerText =
        list[randomIndex];
}

function surpriseMe() {

    const categories = Object.keys(dialogues);

    const randomCategory =
        categories[Math.floor(Math.random() * categories.length)];

    currentCategory = randomCategory;

    randomDialogue();
}

function copyDialogue() {

    const text =
        document.getElementById("dialogue").innerText;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(text)
            .then(() => alert("Dialogue Copied! 😂"))
            .catch(() => alert("Copy not supported in this browser."));
    } else {
        alert("Copy not supported in this browser.");
    }
}
// Favourite Dialogues System

let favourites = JSON.parse(
    localStorage.getItem("favourites") || "[]"
);

function addFavourite() {

    const dialogue =
        document.getElementById("dialogue").innerText;

    if (favourites.includes(dialogue)) {
        alert("Already added to favourites! ❤️");
        return;
    }

    favourites.push(dialogue);

    localStorage.setItem(
        "favourites",
        JSON.stringify(favourites)
    );

    displayFavourites();

    alert("Added to Favourites! ❤️");
}

function displayFavourites() {

    const list = document.getElementById("favouriteList");

    if (favourites.length === 0) {
        list.innerHTML = "No favourites yet!";
        return;
    }

    list.innerHTML = "";

    favourites.forEach((item, index) => {

        const div = document.createElement("div");

        div.innerHTML = `
            <p>${item}</p>
            <button onclick="removeFavourite(${index})">
                ❌ Remove
            </button>
        `;

        list.appendChild(div);
    });
}

function removeFavourite(index) {

    favourites.splice(index, 1);

    localStorage.setItem(
        "favourites",
        JSON.stringify(favourites)
    );

    displayFavourites();
}

// Display saved favourites when website opens
displayFavourites();
const questions = [
{
q: "1. What do you do when the lecturer enters?",
a: ["Sit silently 🤐", "Open Instagram 📱", "Pretend to study 📚", "Go to sleep 😴"]
},
{
q: "2. When are assignments completed?",
a: ["Before deadline 😎", "One day before 😭", "During class 😂", "Copy from friends 🤝"]
},
{
q: "3. What is your favourite college place?",
a: ["Classroom 📚", "Canteen 🍔", "Library 📖", "College ground ⚽"]
},
{
q: "4. What happens during exams?",
a: ["Full preparation 🤓", "God please save me 🙏", "Guess the answers 😂", "Borrow notes 📝"]
},
{
q: "5. What is your attendance situation?",
a: ["75% Fighter 🥊", "Proxy Expert 😎", "Regular Student 📚", "Attendance is missing 😂"]
}
];

let currentQuestion = 0;
let answers = [];

function startQuiz() {
    currentQuestion = 0;
    answers = [];
    showQuestion();
}

function showQuestion() {
    let q = questions[currentQuestion];

    let html = `<h3>${q.q}</h3>`;

    q.a.forEach((option, index) => {
        html += `<button onclick="selectAnswer(${index})">${option}</button>`;
    });

    document.getElementById("quizArea").innerHTML = html;
}

function selectAnswer(index) {
    answers.push(index);

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    let types = [
        "👑 Last Bench Legend",
        "🍟 Canteen Queen",
        "😎 Attendance Fighter",
        "😴 Sleep Mode Student"
    ];

    let counts = [0, 0, 0, 0];

    answers.forEach(answer => counts[answer]++);

    let max = Math.max(...counts);
    let result = types[counts.indexOf(max)];

    document.getElementById("quizArea").innerHTML =
    `<h2>🎉 Your Result!</h2>
    <h3>${result}</h3>
    <p>కాలేజీ లైఫ్‌లో నువ్వే ఒక ప్రత్యేకమైన క్యారెక్టర్! 😂</p>
    <button onclick="startQuiz()">🔄 Play Again</button>`;
}
function attendanceFight(mode) {

    const boyDialogues = [
        "రేయ్ మామా! 75% attendance కోసం ఇంత కష్టపడాలా? 😂",
        "Bunk కొట్టడంలో ఉన్న ఆనందం attendance చూసినప్పుడు పోతుంది! 😭",
        "సార్ ఒక్కసారి consider చేయండి... ఇకపై regular గా వస్తా! 🙏",
        "నా attendance కంటే నా excuses ఎక్కువ సార్! 😂",
        "College కి రావడం కన్నా attendance maintain చేయడం కష్టం!"
    ];

    const girlDialogues = [
        "సార్! నిన్న వచ్చాను సార్... నన్ను గుర్తుపట్టలేదా? 😂",
        "75% attendance కోసం నా పోరాటం కొనసాగుతూనే ఉంటుంది! 😭",
        "సార్ ఒక్కసారి help చేయండి... ప్లీజ్! 🙏",
        "Friends అందరూ present... నేను మాత్రం attendance కోసం tension!",
        "Attendance shortage చూసి నా smile కూడా మాయమైంది! 😂"
    ];

    const dialogues = mode === "boy"
        ? boyDialogues
        : girlDialogues;

    const randomIndex = Math.floor(
        Math.random() * dialogues.length
    );

    document.getElementById("attendanceResult").innerHTML = `
        <h3>😂 Attendance Reality!</h3>
        <p>${dialogues[randomIndex]}</p>
        <button onclick="attendanceFight('${mode}')">
            🔄 Try Again
        </button>
    `;
}
function vivaPanic() {
    const situations = [
        "Sir, answer telusu sir... but gurthu ravatledu! 😂",
        "Friend answer cheppadu, sir nannu explain cheyamannaru! 😭",
        "Sir, one minute time ivvandi! 🤣",
        "Internal marks kosam vachanu sir! 🥲",
        "Theory chadivanu sir, practical marchipoyanu! 😂",
        "Sir: Explain the program. Me: Which program sir? 😭",
        "Viva ayipoyinda sir? Naaku tension ekkuva avutundi! 🤣"
    ];

    const random = Math.floor(Math.random() * situations.length);

    document.getElementById("vivaResult").innerText = situations[random];
}
function exam() {
    let messages = [
        "I studied everything except this question! 😂",
        "Only 5 minutes left! 😭",
        "My friend also doesn't know! 🤣",
        "Please God, pass me! 🙏",
        "What is this question paper? 😵"
    ];

    let random = Math.floor(Math.random() * messages.length);

    document.getElementById("examResult").innerText = messages[random];
}
function canteen() {
    let messages = [
        "Friend: Treat ivvu ra! 😂",
        "Money ledu, hunger ekkuva! 😭",
        "One samosa, three friends! 🤣",
        "Class bunk chesi canteen ki vacham! 😎",
        "Food kosam waiting since morning! 🍕"
    ];

    let random = Math.floor(Math.random() * messages.length);

    document.getElementById("canteenResult").innerText = messages[random];
}
function mood() {
    let moods = [
        "😴 Sleepy",
        "😂 Happy",
        "😭 Stressed",
        "😎 Full Attitude",
        "🤯 Totally Confused"
    ];

    let random = Math.floor(Math.random() * moods.length);

    document.getElementById("moodResult").innerText = moods[random];
}
function playSound() {
    let audio = new AudioContext();
    let oscillator = audio.createOscillator();

    oscillator.connect(audio.destination);
    oscillator.frequency.value = 600;
    oscillator.start();

    oscillator.stop(audio.currentTime + 0.1);
}
window.onload = function() {
    setTimeout(function() {
        alert("🎓 Welcome to Engineering Life Simulator! 😂❤️");
    }, 1000);
};function updateClock() {
    let now = new Date();
    document.getElementById("clock").innerText =
        now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();
let quotes = [
    "Dream big, work hard! 🚀",
    "Every engineer was once a beginner! ❤️",
    "Don't fear exams, fear missing attendance! 😂",
    "Keep learning, keep growing! 🌱",
    "One day, your hard work will pay off! 💪"
];

let randomQuote = Math.floor(Math.random() * quotes.length);

document.getElementById("quote").innerText = quotes[randomQuote];
let secretNumber = Math.floor(Math.random() * 10) + 1;
let score = 0;

function guessNumber() {
    let guess = Number(document.getElementById("guess").value);
    let result = document.getElementById("gameResult");

    if (guess < 1 || guess > 10 || !guess) {
        result.innerText = "Enter a number between 1 and 10!";
    }
   else if (guess === secretNumber) {
    result.innerText = "🎉 Correct! You won!";

    score++;
    document.getElementById("score").innerText = score;

    secretNumber = Math.floor(Math.random() * 10) + 1;
}
   
    else if (guess < secretNumber) {
        result.innerText = "📈 Try a higher number!";
    }
    else {
        result.innerText = "📉 Try a lower number!";
    }
}
let music;

function startMusic() {
    if (music) return;

    music = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
    music.loop = true;
    music.play();
}

function stopMusic() {
    if (music) {
        music.pause();
        music.currentTime = 0;
        music = null;
    }
}
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
function createProfile() {
    let name = document.getElementById("studentName").value;
    let branch = document.getElementById("branch").value;
    let college = document.getElementById("college").value;
    let year = document.getElementById("year").value;

    if (!name || !branch || !college || !year) {
        alert("Please fill all details!");
        return;
    }

    document.getElementById("profileResult").innerHTML = `
        <h3>🎓 Student Profile</h3>
        <p>👤 Name: ${name}</p>
        <p>💻 Branch: ${branch}</p>
        <p>🏫 College: ${college}</p>
        <p>📚 Year: ${year}</p>
        <p>❤️ Engineering Life is Awesome!</p>
    `;
}
function shareWebsite() {
    if (navigator.share) {
        navigator.share({
            title: "Engineering Life Simulator 🎓",
            text: "Check out my Engineering Life Simulator! ❤️",
            url: window.location.href
        });
    } else {
        alert("Sharing is not supported in this browser.");
    }
}