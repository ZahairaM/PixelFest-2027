// Add JavaScript code for your web site here and call it from index.html.






let themeButton = document.getElementById("theme-button");

const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
}

themeButton.addEventListener("click", toggleDarkMode);



let revealableContainers = document.querySelectorAll(".revealable");

const reveal = () => {
    for (let i = 0; i < revealableContainers.length; i++) {
        let current = revealableContainers[i];

        let windowHeight = window.innerHeight;
        let topOfRevealableContainer = current.getBoundingClientRect().top;
        let revealDistance = parseInt(getComputedStyle(current).getPropertyValue("--reveal-distance"), 10);

        if (topOfRevealableContainer < windowHeight - revealDistance) {
            current.classList.add("active");
        }
        else {
            current.classList.remove("active");
        }
    }
}

window.addEventListener("scroll", reveal);




let rsvpForm = document.getElementById("rsvp-form");
let rsvpCount = 200;

const addParticipant = (person) => {
    let participants = document.querySelector(".rsvp-participants");

    let newParticipant = document.createElement("p");
    newParticipant.textContent = `🎮 ${person.name} has RSVP'd!`;

    participants.appendChild(newParticipant);

    rsvpCount++;
    document.getElementById("rsvp-count").textContent =
        `🎟️ ${rsvpCount} gamers are attending PixelFest!`;
}

const validateForm = (event) => {
    event.preventDefault();

    let person = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        game: document.getElementById("game").value.trim()
    };

    if (person.name.length < 2) {
        alert("Please enter your name!");
    }
    else if (!person.email.includes("@") || !person.email.includes(".")) {
        alert("Please enter a valid email!");
    }
    else if (person.game.length < 2) {
        alert("Please enter your favorite game genre!");
    }
    else {
        addParticipant(person);
        toggleModal(person);
        rsvpForm.reset();
    }
}

rsvpForm.addEventListener("submit", validateForm);





let rotateFactor = 0;
let modalImage = document.getElementById("modal-image");

const animateImage = () => {
    if (rotateFactor === 0) {
        rotateFactor = -10;
    }
    else {
        rotateFactor = 0;
    }

    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
}

const toggleModal = (person) => {
    let modal = document.getElementById("success-modal");
    let modalContent = document.getElementById("modal-text");

    modal.style.display = "flex";

    modalContent.textContent =
        `Thanks for RSVPing, ${person.name}! We can't wait to see you at PixelFest 2027!`;

    let intervalId = setInterval(animateImage, 500);

    setTimeout(() => {
        modal.style.display = "none";
        clearInterval(intervalId);
        rotateFactor = 0;
        modalImage.style.transform = "rotate(0deg)";
    }, 5000);
}

