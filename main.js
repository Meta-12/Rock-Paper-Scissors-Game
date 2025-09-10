// Get DOM elements
const gameContainer = document.querySelector(".container");
const userHandImg = document.querySelector(".user_result img");
const cpuHandImg = document.querySelector(".cpu_result img");
const resultText = document.querySelector(".result");
const optionElements = document.querySelectorAll(".option_image");

let isPlaying = false; // Prevent multiple games at once

// All possible hand images and values
const handImages = [
  "images/rock.png",
  "images/paper.png",
  "images/scissors.png",
];
const handValues = ["R", "P", "S"];

// Game outcome lookup
const outcomes = {
  RR: "Draw",
  RP: "Cpu Wins",
  RS: "You Win",
  PP: "Draw",
  PR: "You Win",
  PS: "Cpu Wins",
  SS: "Draw",
  SR: "Cpu Wins",
  SP: "You Win",
};

// Add click event to each option
optionElements.forEach((option, userIndex) => {
  option.addEventListener("click", () => {
    if (isPlaying) return; // Ignore if game is running
    isPlaying = true;

    // Disable all options visually and functionally
    optionElements.forEach((opt) => {
      opt.classList.remove("active");
      opt.style.opacity = "0.5";
      opt.style.pointerEvents = "none";
    });

    // Highlight the selected option
    option.classList.add("active");
    option.style.opacity = "1";

    // Show waiting message and set both hands to rock
    resultText.textContent = "Wait...";
    userHandImg.src = handImages[0];
    cpuHandImg.src = handImages[0];

    // Start shake animation
    gameContainer.classList.add("start");

    setTimeout(() => {
      // Stop shake animation
      gameContainer.classList.remove("start");

      // Show user's actual choice
      const userImg = option.querySelector("img").src;
      userHandImg.src = userImg;

      // CPU random choice
      const cpuIndex = Math.floor(Math.random() * 3);
      cpuHandImg.src = handImages[cpuIndex];

      // Determine winner
      const userValue = handValues[userIndex];
      const cpuValue = handValues[cpuIndex];
      const outcomeKey = userValue + cpuValue;
      resultText.textContent = outcomes[outcomeKey];

      // Re-enable all options
      optionElements.forEach((opt) => {
        opt.style.opacity = "0.5";
        opt.style.pointerEvents = "auto";
      });

      isPlaying = false;
    }, 2500);
  });
});
