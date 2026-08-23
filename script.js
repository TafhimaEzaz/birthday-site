function showSurprise() {

    let message = document.getElementById("surprise");

    if (message.style.display === "none" || message.style.display === "") {

        message.style.display = "block";

        createConfetti();

    } else {

        message.style.display = "none";

    }
}


/* Simple confetti */

function createConfetti() {

    for (let i = 0; i < 30; i++) {

        let confetti = document.createElement("div");

        confetti.innerHTML = "🎉";

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.top = "-20px";
        confetti.style.fontSize = "20px";
        confetti.style.zIndex = "1000";

        document.body.appendChild(confetti);

        let fall = confetti.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)"
                },
                {
                    transform:
                        "translateY(100vh) rotate(360deg)"
                }
            ],
            {
                duration: 2000 + Math.random() * 2000,
                easing: "linear"
            }
        );

        fall.onfinish = function () {
            confetti.remove();
        };
    }
}