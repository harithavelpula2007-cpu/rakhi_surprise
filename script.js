/* =====================================================
   QUESTION PHOTOS
===================================================== */

const questionMemories = [
    {
        question: "What is the memorable day for me?",
        answers: [
            "Feb-9 😌",
            "June 20",
            "July 28 🤝"
        ],
        image: "https://i.ibb.co/7JMk3QJz/me-and-anna-9.jpg",
        memory: "This is one of those little moments that I will always remember. ❤️"
    },

    {
        question: "What is the word I say most of the time? 🤗",
        answers: [
            "Mr Praveen Kumar Korlpati 😎",
            "NTG",
            "Annayaaaaaaa 💓"
        ],
        image: "https://i.ibb.co/HDCtfd9Z/me-and-anna-1.jpg",
        memory: "And obviously... Annayaaaaaaa is the correct answer ❤️"
    },

    {
        question: "Do you remember the moment that happened on July 28, 2026? 🥹",
        answers: [
            "Of course ❤️",
            "How could I forget?",
            "I need a memory refresh 🤔"
        ],
        image: "https://i.ibb.co/TqdKqF8p/me-and-anna-7.jpg",
        memory: "Some moments deserve to be remembered forever. 🥹"
    },

    {
        question: "Who misses whom more when we're far away? 🥺",
        answers: [
            "You miss me more ❤️",
            "I miss you more 🥹",
            "Let's say... both 👣"
        ],
        image: "https://i.ibb.co/tpW6m5jJ/me-and-anna-8.jpg",
        memory: "Distance is annoying... but somehow it makes our bond even more special. 🫂"
    },

    {
        question: "If we could go back to one memory, which would you choose? ❤️",
        answers: [
            "Our funniest day 😂",
            "Our best day 🥹",
            "Every day with you 🫂"
        ],
        image: "https://i.ibb.co/w1GMHhk/me-and-anna-2.jpg",
        memory: "Maybe the best memories aren't the biggest ones... they're simply the ones where we were together. ❤️"
    }
];


/* =====================================================
   GALLERY PHOTOS
===================================================== */

const galleryPhotos = [
    {
        image: "https://i.ibb.co/VWM9t4Fw/me-and-anna-4.jpg",
        caption: "One of my favourite memories ❤️"
    },

    {
        image: "https://i.ibb.co/cc80HG9B/me-and-anna-3.jpg",
        caption: "Just us. 🫶"
    },

    {
        image: "https://i.ibb.co/DHfrcyFq/me-and-anna-6.jpg",
        caption: "always with you to bless you 👣"
    },

    {
        image: "https://i.ibb.co/chqfCFzb/me-and-anna-12.jpg",
        caption: "My favourite person ❤️"
    },

    {
        image: "https://i.ibb.co/GvS16t3N/me-and-anna-11.jpg",
        caption: "appa 🫀"
    },

    {
        image: "https://i.ibb.co/RpMBJSgj/me-and-anna-10.jpg",
        caption: "Forever my Annaya 🫂"
    }
];


/* =====================================================
   VIDEOS
===================================================== */

const videos = [
    {
        video: "https://videotourl.com/videos/1787850832254-2e09e8cc-d9c2-4dcf-aec4-1b4bfe070bff.mp4",
        caption: "Some memories deserve to be replayed again and again. 🥹"
    }
];


/* =====================================================
   FINAL BACKGROUND MEMORIES
===================================================== */

const finalMemories = [
    {
        type: "image",
        src: "https://i.ibb.co/7JMk3QJz/me-and-anna-9.jpg"
    },

    {
        type: "image",
        src: "https://i.ibb.co/HDCtfd9Z/me-and-anna-1.jpg"
    },

    {
        type: "image",
        src: "https://i.ibb.co/TqdKqF8p/me-and-anna-7.jpg"
    },

    {
        type: "image",
        src: "https://i.ibb.co/tpW6m5jJ/me-and-anna-8.jpg"
    },

    {
        type: "image",
        src: "https://i.ibb.co/w1GMHhk/me-and-anna-2.jpg"
    }
];


/* =====================================================
   FINAL MESSAGE
===================================================== */

const finalMessage = `Annaya❤️,

I don't know if I say this enough...

But I am really lucky to have you.

Thanks Annaya for being there for mee. 🥺

Nanu chala baristhav.
Nenu entha allari chesina,
gola chesina anta baristhav kada nuvvu,
ento opika tho. 🥺

Konni sarlu kopam tepinchina sare
em anavu nanu. 🤭

Chorryy ey 🤌

Nanu ento safe ga,
happy ga chusukovali anukuntav.

Nuvvu anukuntunattu gane
nenu nee daggara happy ga,
safe ga unnanu. 🤗

And nitho unnatha sepu
I'm very happy 😌😌
and safe 🫶

Nenu oka two days nundi
chala excited ga unna.

Thanks Annaya.

Nanu chala baristhav.
Enta visikinchina sare
opika tho untav.

Thank you so much Annaya
for that. 🥺

Oka father tana kuthurini
safe ga chusukuntunnattu
chusukuntav nanu.

Konni sarlu ayithe
nanu evaru ardam chesukoni
time lo nuvvu unnav.

Nanu ardam chesukunav.

Ento jagrta ga,
careful ga untav.

Naku edaina problem vachina
ventaney solve chestha ani
naku support ga unnav.

Nanu strong ga cheyadaniki
try chesthav.

Naku emaina ayithe
asalu undalevu kada nuvvu...

Kani ayina nenu
chinna chinna debalu
taghinchukuntuney unta. 😭

Edo oka pani chesi...

Sorry ey 🤌

Thank you so much Annayaaa...

My dearest Annayaa ❤️

Distance may have taken away
the everyday moments...

But it can never take away
the memories we've already made.

No matter how far you are,

you'll always be my Annaya.

And I'll always be your

Jerry gadu. ❤️`;


/* =====================================================
   VARIABLES
===================================================== */

let currentQuestion = 0;
let selectedAnswer = false;
let typingStarted = false;


/* =====================================================
   START SURPRISE
===================================================== */

function startSurprise() {

    console.log("PRESS ENTER clicked!");

    const opening = document.getElementById("opening");
    const main = document.getElementById("main");

    if (!opening || !main) {
        console.error("Opening or main section not found.");
        return;
    }

    opening.style.opacity = "0";

    setTimeout(function () {

        opening.style.display = "none";
        main.style.display = "block";

        createHearts(10);

        document.body.style.overflowX = "hidden";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);
}


/* =====================================================
   GO TO QUESTIONS
===================================================== */

function goToQuestions() {

    const questions = document.getElementById("questions");

    if (!questions) return;

    questions.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* =====================================================
   LOAD QUESTION
===================================================== */

function loadQuestion() {

    const q = questionMemories[currentQuestion];

    if (!q) return;

    selectedAnswer = false;

    const questionNumber =
        document.getElementById("questionNumber");

    const questionText =
        document.getElementById("questionText");

    const answers =
        document.getElementById("answers");

    const memoryReveal =
        document.getElementById("memoryReveal");

    const answerWarning =
        document.getElementById("answerWarning");

    questionNumber.innerText =
        "Question " +
        (currentQuestion + 1) +
        " of " +
        questionMemories.length;

    questionText.innerText = q.question;

    answers.innerHTML = "";

    q.answers.forEach(function (answer) {

        const button =
            document.createElement("div");

        button.className = "answer";

        button.innerText = answer;

        button.addEventListener("click", function () {
            selectAnswer(button);
        });

        answers.appendChild(button);
    });

    memoryReveal.style.display = "none";
    answerWarning.style.display = "none";
}


/* =====================================================
   SELECT ANSWER
===================================================== */

function selectAnswer(button) {

    selectedAnswer = true;

    const allAnswers =
        document.querySelectorAll(".answer");

    allAnswers.forEach(function (item) {
        item.classList.remove("selected");
    });

    button.classList.add("selected");

    showMemory();
}


/* =====================================================
   SHOW MEMORY
===================================================== */

function showMemory() {

    const q = questionMemories[currentQuestion];

    const reveal =
        document.getElementById("memoryReveal");

    const image =
        document.getElementById("memoryImage");

    const memoryText =
        document.getElementById("memoryText");

    image.src = q.image;

    image.onerror = function () {
        console.error("Image could not load:", q.image);
    };

    memoryText.innerText = q.memory;

    reveal.style.display = "block";

    createHearts(20);
    createSparkles(25);

    setTimeout(function () {

        reveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);
}


/* =====================================================
   NEXT QUESTION
===================================================== */

function nextQuestion() {

    if (!selectedAnswer) {

        const warning =
            document.getElementById("answerWarning");

        warning.style.display = "block";

        warning.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        createHearts(5);

        return;
    }

    currentQuestion++;

    if (currentQuestion >= questionMemories.length) {

        document
            .getElementById("photos")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        return;
    }

    loadQuestion();

    document
        .getElementById("questions")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
}


/* =====================================================
   CREATE HEARTS
===================================================== */

function createHearts(amount) {

    const heartTypes = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💘",
        "🫶"
    ];

    for (let i = 0; i < amount; i++) {

        const heart =
            document.createElement("div");

        heart.className = "float-heart";

        heart.innerText =
            heartTypes[
                Math.floor(
                    Math.random() * heartTypes.length
                )
            ];

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.fontSize =
            15 + Math.random() * 20 + "px";

        heart.style.animationDuration =
            3 + Math.random() * 3 + "s";

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 6500);
    }
}


/* =====================================================
   CREATE SPARKLES
===================================================== */

function createSparkles(amount) {

    const sparkleTypes = [
        "✨",
        "⭐",
        "🌟",
        "💫"
    ];

    for (let i = 0; i < amount; i++) {

        const sparkle =
            document.createElement("div");

        sparkle.className = "sparkle";

        sparkle.innerText =
            sparkleTypes[
                Math.floor(
                    Math.random() * sparkleTypes.length
                )
            ];

        sparkle.style.left =
            Math.random() * 100 + "vw";

        sparkle.style.top =
            20 + Math.random() * 60 + "vh";

        document.body.appendChild(sparkle);

        setTimeout(function () {
            sparkle.remove();
        }, 1600);
    }
}


/* =====================================================
   CREATE PHOTO GALLERY
===================================================== */

function createGallery() {

    const gallery =
        document.getElementById("photoTimeline");

    if (!gallery) return;

    gallery.innerHTML = "";

    galleryPhotos.forEach(function (item, index) {

        const card =
            document.createElement("div");

        card.className = "timeline-photo";

        const image =
            document.createElement("img");

        image.src = item.image;
        image.alt = "Memory " + (index + 1);

        const caption =
            document.createElement("p");

        caption.innerText = item.caption;

        card.appendChild(image);
        card.appendChild(caption);

        gallery.appendChild(card);
    });
}


/* =====================================================
   CREATE VIDEOS
===================================================== */

function createVideos() {

    const container =
        document.getElementById("videoContainer");

    if (!container) return;

    container.innerHTML = "";

    videos.forEach(function (item) {

        const card =
            document.createElement("div");

        card.className = "video-card";

        const video =
            document.createElement("video");

        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";

        const source =
            document.createElement("source");

        source.src = item.video;
        source.type = "video/mp4";

        video.appendChild(source);

        const caption =
            document.createElement("div");

        caption.className = "video-caption";
        caption.innerText = item.caption;

        card.appendChild(video);
        card.appendChild(caption);

        container.appendChild(card);
    });
}


/* =====================================================
   CREATE FINAL BACKGROUND
===================================================== */

function createFinalBackground() {

    const background =
        document.getElementById(
            "finalMemoryBackground"
        );

    if (!background) return;

    background.innerHTML = "";

    const memories = [
        ...finalMemories,
        ...finalMemories
    ];

    memories.forEach(function (item) {

        if (item.type === "image") {

            const img =
                document.createElement("img");

            img.src = item.src;
            img.alt = "Our memory";

            background.appendChild(img);
        }

        if (item.type === "video") {

            const video =
                document.createElement("video");

            video.src = item.src;

            video.autoplay = true;
            video.loop = true;
            video.muted = true;
            video.playsInline = true;

            background.appendChild(video);
        }
    });
}


/* =====================================================
   GO TO VIDEOS
===================================================== */

function goToVideos() {

    const videosSection =
        document.getElementById("videos");

    if (!videosSection) return;

    videosSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* =====================================================
   GO TO FINAL
===================================================== */

function goToFinalMessage() {

    const finalSection =
        document.getElementById("final");

    if (!finalSection) return;

    finalSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    setTimeout(function () {
        startTypingMessage();
    }, 700);
}


/* =====================================================
   TYPING EFFECT
===================================================== */

function startTypingMessage() {

    if (typingStarted) return;

    typingStarted = true;

    createFinalBackground();

    const box =
        document.getElementById("typingMessage");

    const cursor =
        document.getElementById("typingCursor");

    const signature =
        document.getElementById("finalSignature");

    const happyRakhi =
        document.getElementById("happyRakhi");

    box.innerHTML = "";

    let index = 0;

    function typeCharacter() {

        if (index < finalMessage.length) {

            const character =
                finalMessage[index];

            if (character === "\n") {

                box.innerHTML += "<br>";

            } else {

                box.innerHTML +=
                    character;
            }

            index++;

            setTimeout(
                typeCharacter,
                28
            );

        } else {

            cursor.style.display = "none";

            signature.style.display = "block";

            setTimeout(function () {

                happyRakhi.style.display = "block";

                createHearts(30);

            }, 800);
        }
    }

    typeCharacter();
}


/* =====================================================
   INITIALIZE WEBSITE
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadQuestion();

        createGallery();

        createVideos();

        console.log(
            "Rakhi website loaded successfully ❤️"
        );
    }
);