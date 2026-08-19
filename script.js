let userScore = 0;
let computerScore = 0;

function play(userChoice) {

    let choices = ["tosh", "qaychi", "qogoz"];

    let computerChoice =
        choices[Math.floor(Math.random() * 3)];

    document.getElementById("computer").innerText =
        "Kompyuter: " + computerChoice;

    if (userChoice == computerChoice) {

        document.getElementById("result").innerText =
            "Durrang!";

    } else if (
        userChoice == "tosh" && computerChoice == "qaychi" ||
        userChoice == "qaychi" && computerChoice == "qogoz" ||
        userChoice == "qogoz" && computerChoice == "tosh"
    ) {

        userScore++;

        document.getElementById("result").innerText =
            "Siz yutdingiz!";

    } else {

        computerScore++;

        document.getElementById("result").innerText =
            "Kompyuter yutdi!";
    }

    document.getElementById("userScore").innerText = userScore;

    document.getElementById("computerScore").innerText = computerScore;
}