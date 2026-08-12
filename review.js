let overallRating = "";
let contactAllowed = null;

const ratings = {
    cleanliness: 0,
    comfort: 0,
    staff: 0,
    service: 0,
    value: 0
};


/* =========================
   CHAT BOT
========================= */

function addMessage(text, type = "bot") {

    const chatBox = document.getElementById("chatBox");

    const message = document.createElement("div");

    message.className =
        `message ${type === "bot" ? "bot-message" : "user-message"}`;

    message.innerHTML = text;

    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;
}


function selectOverall(value) {

    overallRating = value;

    const labels = {
        excellent: "⭐ ممتازة",
        good: "😊 جيدة",
        average: "😐 متوسطة",
        bad: "☹️ تحتاج تحسين"
    };

    addMessage(labels[value], "user");

    const options = document.getElementById("chatOptions");

    options.innerHTML = "";


    setTimeout(() => {

        if (value === "excellent") {

            addMessage(
                "يسعدني جدًا سماع ذلك! 🤍<br><br>" +
                "وش أكثر شيء أعجبك في إقامتك؟"
            );

        }

        else if (value === "good") {

            addMessage(
                "جميل جدًا 🤍<br><br>" +
                "خلينا نعرف وش اللي ممكن يخلي إقامتك القادمة أفضل."
            );

        }

        else if (value === "average") {

            addMessage(
                "شكرًا لصراحتك 🤍<br><br>" +
                "مهم بالنسبة لنا نعرف وين نقدر نحسن تجربتك."
            );

        }

        else {

            addMessage(
                "أتأسف إن تجربتك ما كانت بالمستوى المتوقع 🤍<br><br>" +
                "ملاحظتك مهمة جدًا لنا، وبنحاول نفهم وش اللي حصل."
            );

        }


        options.innerHTML = `
            <button onclick="focusImprovement()">
                💬 بكتب ملاحظتي
            </button>

            <button onclick="scrollToRatings()">
                ⭐ أكمل التقييم
            </button>
        `;

    }, 600);
}


/* =========================
   RATINGS
========================= */

document.querySelectorAll(".stars").forEach(starContainer => {

    const buttons = starContainer.querySelectorAll("button");

    const category = starContainer.dataset.rating;


    buttons.forEach((button, index) => {

        button.addEventListener("click", () => {

            const score = index + 1;

            ratings[category] = score;


            buttons.forEach((btn, i) => {

                btn.classList.toggle(
                    "active",
                    i < score
                );

            });

        });

    });

});


/* =========================
   CONTACT
========================= */

function chooseContact(answer) {

    contactAllowed = answer;

    const yes = document.getElementById("contactYes");

    const no = document.getElementById("contactNo");

    yes.classList.remove("selected");

    no.classList.remove("selected");


    if (answer) {

        yes.classList.add("selected");

        document
            .getElementById("personalInfo")
            .classList.add("show");

    }

    else {

        no.classList.add("selected");

        document
            .getElementById("personalInfo")
            .classList.remove("show");

    }

}


/* =========================
   HELPER BUTTONS
========================= */

function focusImprovement() {

    document
        .getElementById("improvement")
        .focus();

    document
        .getElementById("improvement")
        .scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

}


function scrollToRatings() {

    document
        .getElementById("evaluationCard")
        .scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

}


/* =========================
   SUBMIT
========================= */

function submitReview() {

    const liked =
        document.getElementById("liked").value.trim();

    const improvement =
        document.getElementById("improvement").value.trim();

    const name =
        document.
        getElementById("guestName").value.trim();

    const phone =
        document.getElementById("guestPhone").value.trim();


    if (!overallRating) {

        alert("خلينا نعرف أول كيف كانت إقامتك 🤍");

        return;
    }


    const missingRating =
        Object.values(ratings).some(
            rating => rating === 0
        );


    if (missingRating) {

        alert("باقي بعض التقييمات، عطنا رأيك فيها 🤍");

        return;
    }


    if (!liked && !improvement) {

        alert("اكتب لنا ولو ملاحظة بسيطة عن تجربتك 🤍");

        return;
    }


    if (contactAllowed === true && !name) {

        alert("اكتب اسمك عشان نقدر نتواصل معك.");

        return;
    }


    const reviewData = {

        overall: overallRating,

        ratings: ratings,

        liked: liked,

        improvement: improvement,

        contactRequested: contactAllowed,

        guestName: name,

        guestPhone: phone,

        submittedAt: new Date().toISOString()

    };


    /*
        في المرحلة القادمة سنرسل reviewData
        إلى Google Sheets / Backend.

        حاليًا نعرض صفحة النجاح فقط.
    */

    console.log("TUVANA REVIEW:", reviewData);


    document
        .getElementById("successScreen")
        .classList.add("show");

}


function closeSuccess() {

    document
        .getElementById("successScreen")
        .classList.remove("show");

}