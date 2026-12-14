

const button = document.getElementById("openButton");
const message = document.getElementById("message");

button.addEventListener("click", function() {

    message.classList.remove("hidden");

    button.textContent = "Ти відкрив моє серце ♥";

});
const letters = {
    1: {
        title: "С чего всё началось...",
        text: "Я не знаю, в какой именно момент ты стал для меня таким особенным. Но я знаю, что наше знакомство стало началом чего-то прекрасного. Иногда самые важные истории начинаются совершенно неожиданно."
    },

    2: {
        title: "Когда я скучаю...",
        text: "Иногда расстояние кажется бесконечным. Мне хочется быть рядом, видеть твою улыбку и просто обнимать тебя. Но даже через километры ты остаёшься человеком, о котором я думаю с нежностью."
    },

    3: {
        title: "Наше маленькое будущее...",
        text: "Я мечтаю о времени, когда между нами больше не будет расстояний. О простых вечерах вместе, прогулках, объятиях и моментах, которые нам больше не придётся представлять. И я очень хочу прожить их с тобой."
    }
};

function openLetter(number) {
    document.getElementById("letterTitle").textContent =
        letters[number].title;

    document.getElementById("letterText").textContent =
        letters[number].text;

    document.getElementById("letterPopup").classList.add("active");
}

function closeLetter() {
    document.getElementById("letterPopup").classList.remove("active");
}
// ДАТА ПОЧАТКУ НАШИХ СТОСУНКІВ

const relationshipDate = new Date(2026, 6, 14, 0, 0, 0);

function updateCounter() {

    const now = new Date();

    let difference = now - relationshipDate;

    if (difference < 0) {
        difference = 0;
    }

    const seconds = Math.floor(difference / 1000);

    const days = Math.floor(seconds / 86400);

    const hours = Math.floor((seconds % 86400) / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    const remainingSeconds = seconds % 60;

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(remainingSeconds).padStart(2, "0");

}

updateCounter();

setInterval(updateCounter, 1000);
// МУЗЫКАЛЬНЫЙ ПЛЕЕР

const ourSong = document.getElementById("ourSong");

const playButton = document.getElementById("playButton");

const pauseButton = document.getElementById("pauseButton");

const vinyl = document.getElementById("vinyl");

playButton.addEventListener("click", function() {

    ourSong.play();

});

pauseButton.addEventListener("click", function() {

    ourSong.pause();

});

ourSong.addEventListener("play", function() {

    vinyl.classList.add("playing");

});

ourSong.addEventListener("pause", function() {

    vinyl.classList.remove("playing");

});

ourSong.addEventListener("ended", function() {

    vinyl.classList.remove("playing");

});
// ІНТЕРАКТИВНА ЗАГАДКА

const answerInput = document.getElementById("answerInput");

const answerButton = document.getElementById("answerButton");

const answerMessage = document.getElementById("answerMessage");

const secretReward = document.getElementById("secretReward");

answerButton.addEventListener("click", function() {

    const answer = answerInput.value.trim().toLowerCase();

    if (answer === "кохання") {

        answerMessage.textContent = "Ти знайшов правильну відповідь!";

        secretReward.classList.add("show");

    } else if (answer === "") {

        answerMessage.textContent = "Спочатку спробуй щось написати ♡";

    } else {

        answerMessage.textContent = "Не зовсім... Спробуй ще раз.";

    }

});
// ФІНАЛЬНИЙ ЛИСТ

const finalLetter = document.getElementById("finalLetter");

const finalLetterButton = document.getElementById("finalLetterButton");

const closeFinalLetter = document.getElementById("closeFinalLetter");

const floatingEffects = document.getElementById("floatingEffects");

// Открытие письма

finalLetterButton.addEventListener("click", function() {

    finalLetter.classList.add("active");

    createFloatingEffects();

});

// Закрытие письма

closeFinalLetter.addEventListener("click", function() {

    finalLetter.classList.remove("active");

});

// Создание сердечек и звёзд

function createFloatingEffects() {

    floatingEffects.innerHTML = "";

    const symbols = ["♥", "♡", "✦", "★", "✧"];

    for (let i = 0; i < 25; i++) {

        const item = document.createElement("span");

        item.classList.add("floating-item");

        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.left = Math.random() * 100 + "%";

        item.style.animationDelay = Math.random() * 3 + "s";

        item.style.animationDuration =
            (4 + Math.random() * 4) + "s";

        item.style.fontSize =
            (15 + Math.random() * 25) + "px";

        item.style.color =
            Math.random() > 0.5 ? "#d99aaa" : "#f1d7b8";

        floatingEffects.appendChild(item);

    }

}
const sections = document.querySelectorAll("body > section");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.3
});

sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});
// Случайные секретные послания

const secretButton = document.getElementById("secretButton");
const secretText = document.getElementById("secretText");

const messages = [
    "Навіть на відстані ти завжди поруч із моїм серцем. ♡",

    "Якби я могла зараз опинитися будь-де, я б обрала твої обійми.",

    "Ти — моя найулюбленіша частина цього всесвіту. ✨",

    "Відстань нічого не змінює. Я все одно обираю тебе.",

    "Пам'ятай, десь є людина, яка дуже сильно тебе любить.",

    "Я рахую не кілометри між нами, а миті до нашої зустрічі. 🌙",

    "Ти — моє маленьке диво у величезному всесвіті. ♡"
];

secretButton.addEventListener("click", function(event) {

        // Создаём летающие сердечки
    for (let i = 0; i < 7; i++) {

        const heart = document.createElement("span");

        heart.classList.add("floating-heart");
        heart.textContent = "♡";

        heart.style.left = (event.clientX + Math.random() * 80 - 40) + "px";
        heart.style.top = (event.clientY + Math.random() * 40 - 20) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2000);
    }

    const randomIndex = Math.floor(Math.random() * messages.length);

    secretText.style.opacity = "0";

    setTimeout(function() {
        secretText.textContent = messages[randomIndex];
        secretText.style.opacity = "1";
    }, 300);

});
// Финальная кнопка

const finalButton = document.getElementById("finalButton");
const finalMessage = document.getElementById("finalMessage");

finalButton.addEventListener("click", function() {

    finalMessage.style.display = "block";

    setTimeout(function() {
        finalMessage.classList.add("show");
    }, 50);

    finalButton.style.display = "none";

});