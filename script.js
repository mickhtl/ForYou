
const stars = document.getElementById("stars");

for (let i = 0; i < 120; i++) {

    const star = document.createElement("span");

    star.classList.add("star");

    const size = Math.random() * 2.5 + 0.5;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration =
        (Math.random() * 4 + 2) + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    stars.appendChild(star);
}

const heart = document.getElementById("heart");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const hint = document.getElementById("hint");
const heading = document.querySelector("h1");

heart.addEventListener("click", function () {

    envelope.classList.add("open");

    hint.style.opacity = "0";

    setTimeout(function () {

        envelope.classList.add("fade");

    }, 2500);

    setTimeout(function () {

        envelope.style.display = "none";
        heading.style.display = "none";
        hint.style.display = "none";

        letter.hidden = false;
        letter.classList.add("visible");

    }, 3500);

}, { once: true });

const continueButton = document.getElementById("continue");
const finale = document.getElementById("finale");
const finalText = document.getElementById("final-text");
const finalHeart = document.getElementById("final-heart");

const starLeft = document.getElementById("star-left");
const starRight = document.getElementById("star-right");


function showText(text) {

    finalText.classList.remove("show");

    setTimeout(function () {

        finalText.textContent = text;
        finalText.classList.add("show");

    }, 1400);
}


continueButton.addEventListener("click", function () {

    letter.classList.add("disappear");

    setTimeout(function () {

        letter.hidden = true;
        finale.hidden = false;

        window.scrollTo(0, 0);

        setTimeout(function () {

            finale.classList.add("unite");

        }, 100);


        showText(
            "Ich weiß nicht, wann ich dich endlich in meinen Armen halten darf."
        );


        setTimeout(function () {

            showText(
                "Ich weiß nicht, wie viele Nächte wir bis dahin noch unter demselben Himmel einschlafen müssen, ohne nebeneinander liegen zu können."
            );

        }, 6500);


        setTimeout(function () {

            showText(
                "Aber eines weiß ich mit ganz besonderer Gewissheit, wie ich sie noch nie zuvor empfunden habe."
            );

        }, 15500);


        setTimeout(function () {

            starLeft.style.opacity = "0";
            starRight.style.opacity = "0";

            finalHeart.style.opacity = "1";

        }, 17500);


        setTimeout(function () {

            showText(
                "Was das ist, möchte ich dir nicht länger schreiben, sondern endlich sagen."
            );

        }, 23500);


        setTimeout(function () {

            finalText.classList.remove("show");

        }, 33000);

    }, 1500);

}, { once: true });
