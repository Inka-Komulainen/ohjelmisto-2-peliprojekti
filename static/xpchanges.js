"use strict";
let isPaused = false;
let isCatching = false;
let isOverlap = null;
let returningSpeed = 1; // normal speed is 1px/millisecond, increase to make faster
let timer = null;
let selectedTool = localStorage.getItem("selectedTool") || "default";
let points = Number(localStorage.getItem("points")) || 0;
let targetpoints = 100; // set target points here
let time = 30; // set time here

// hook code starts here
function checkOverlap(hook) {
  const hookBorder = hook.getBoundingClientRect();
  let fishBorder = null;
  let fishArray = document.getElementsByClassName("fish");
  if (fishArray == null) {
    return;
  } else {
    for (let fish of fishArray) {
      fishBorder = fish.getBoundingClientRect();
      let isTouching = !(
        hookBorder.top > fishBorder.bottom ||
        hookBorder.right < fishBorder.left ||
        hookBorder.bottom < fishBorder.top ||
        hookBorder.left > fishBorder.right
      );
      if (isTouching == true) {
        let id = fish.id; //get name of fish, then depending on name change visual to reflect gained points
        if (id == "smallfish") {
          fish.style.backgroundImage = 'url("visuals/gain20p.png")';
          fish.style.transform = "scaleX(1)"; //if picture were flipped due to swimming direction, flip to correct direction
          return;
        } else if (id == "mediumfish") {
          fish.style.backgroundImage = 'url("visuals/lose20p.png")';
          fish.style.transform = "scaleX(1)";
          return;
        } else if (id == "bigfish") {
          fish.style.backgroundImage = 'url("visuals/gain50p.png")';
          fish.style.transform = "scaleX(1)";
          return;
        }
      }
    }
    return false;
  }
}

function hookCatch() {
  let hook = document.getElementById("hook");
  hook.classList.remove("triangle-down"); // check that style matches
  hook.classList.add("reel");

  let reelLength = 4;
  let touchBorder = false;

  const reel = setInterval(function () {
    if (isPaused) return;
    hook.style.height = reelLength + "px";

    if (reelLength < 4) {
      // when reel is back at starting position, it starts the rotation again
      clearInterval(reel);
      hook.classList.remove("reel"); //check that style matches
      hook.classList.add("triangle-down");
      isCatching = false;
      hookRotation();
      return;
    }
    // Set return speed depending on selected tool
    if (selectedTool === "item1") {
      returningSpeed = 2;
    } else if (selectedTool === "item3") {
      returningSpeed = 3;
    } else {
      returningSpeed = 1;
    }

    if (reelLength == 550) {
      // insert here at which point reel returns
      touchBorder = true;
    }
    //Move the reel
    if (touchBorder === false) {
      if (selectedTool === "item1") {
        reelLength += 2;
      } else if (selectedTool === "item3") {
        reelLength += 3;
      } else {
        reelLength += 1;
      }
    } else {
      reelLength -= returningSpeed;
    }

    if (touchBorder == false) {
      isOverlap = checkOverlap(hook); // checks if hook and fish elements are overlapping

      if (isOverlap !== false && isOverlap !== null) {
        // Start returning immediately. all point and fish handling are done in other function, so all we need to do is handle hook
        touchBorder = true;
      }
    }
  }, 1);
}

function add_points(number) {
  points += number;
  //To show the remaining points while going through different html pages
  localStorage.setItem("points", points);
  document.getElementById("score").innerHTML = points;

  if (points >= targetpoints) {
    alert("You Win! You have reached the target points!");
  }
}

function hookRotation() {
  let degree = 0;
  let timesLeft = 0;
  let timesRight = 0;
  var rotator = setInterval(function () {
    if (isPaused) return;
    let hook = document.getElementById("hook");
    hook.style.transform = `rotate(${degree}deg)`;

    //the hook can rotate right only once it has fully moved to the left and vice versa
    // in starting position (0deg) hook points straight down
    if (degree == 90) {
      // set how far the hook rotates to left here
      timesLeft += 1;
    }
    if (degree == -90) {
      // set how far the hook rotates to right here
      timesRight += 1;
    }

    if (timesLeft == timesRight) {
      degree += 1;
    } else {
      degree -= 1;
    }
  }, 5);

  var gameScreen = document.getElementById("lake"); //stops the rotation when gamescreen clicked
  gameScreen.addEventListener("click", (event) => {
    clearInterval(rotator);
    if (isCatching == false) {
      hookCatch();
    }
    isCatching = true;
  });
}
// hook code ends here

function startTimer() {
  if (timer !== null) return;
  timer = setInterval(function () {
    if (isPaused) return;
    let timerDisplay = document.getElementById("timer"); //make sure the id matches in final html
    timerDisplay.innerHTML = time + "s";
    time -= 1;
    
    if (time < 0) {
      // time over
      clearInterval(timer);
      timerDisplay.innerHTML = "time over!";
    }
  }, 1000);
}

function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

var id = null;
let fishCall = null;
const fishSetIntervals = []; //stores timers
const fishInLake = []; //stores fish made
let fishLoopNumber = 0; //how many fish and settimers have been made

function myMove() {
  const smallfish = {
    //information for every fish, with height and position information as well as id
    id: "smallfish",
    speed: 5,
    minheight: 0,
    maxheight: 440,
    finpos: 887,
  };
  const mediumfish = {
    id: "mediumfish",
    speed: 3.5,
    minheight: 0,
    maxheight: 413,
    finpos: 835,
  };
  const bigfish = {
    id: "bigfish",
    speed: 2,
    minheight: 200,
    maxheight: 406,
    finpos: 713,
  };

  const fishlist = [smallfish, mediumfish, bigfish]; //every fish listed for random selection

  fishCall = setInterval(function () {
    if (time <= 1 || isPaused) {
      clearInterval(fishCall); //if out of time or paused stop the production of fish
    }
    const fishselect = fishlist[getRandomInt(0, 3)];

    fishInLake[fishLoopNumber] = document.createElement("div");
    fishInLake[fishLoopNumber].id = `${fishselect.id}`;
    fishInLake[fishLoopNumber].classList.add("fish");
    const lake = document.getElementById("lake");
    lake.appendChild(fishInLake[fishLoopNumber]);
    fishInLake[fishLoopNumber].style.top =
      getRandomInt(`${fishselect.minheight}`, `${fishselect.maxheight}`) + "px";
    const rightorleft = getRandomInt(0, 2);

    switch (rightorleft) {
      case 0:
        fishInLake[fishLoopNumber].style.left = 0; //start from very leftmost position
        fishSetIntervals[fishLoopNumber] = setInterval(moveright, `${fishselect.speed}`, 0, `${fishselect.finpos}`, fishInLake[fishLoopNumber], fishLoopNumber);
        fishLoopNumber += 1;
        break;

      case 1:
        fishInLake[fishLoopNumber].style.left = `${fishselect.finpos}`; //start from the very rightmost position
        fishInLake[fishLoopNumber].style.transform = "scaleX(-1)";
        fishSetIntervals[fishLoopNumber] = setInterval(moveleft, `${fishselect.speed}`, `${fishselect.finpos}`, fishInLake[fishLoopNumber], fishLoopNumber);
        fishLoopNumber += 1;
    }

    function moveright(pos, finpos, elem, digit) {
      // for pause and resume fish movements
      if (isPaused) return;
      if (pos == finpos) {
        //if fish position close enough to edge, get rid of element
        clearInterval(fishSetIntervals[digit]);
        //const bgname = elem.style.backgroundImage.valueOf();
        //checkFishScore(bgname);
        lake.removeChild(elem);
      } else {
        pos++;
        elem.style.left = pos + "px";
      }
    }
    function moveleft(pos, elem, digit) {
      // for pause and resume fish movements
      if (isPaused) return;
      if (pos == 0) {
        clearInterval(fishSetIntervals[digit]);
        //const bgname = elem.backgroundImage;
        //checkFishScore(bgname);
       lake.removeChild(elem);
      } else {
        pos--;
        elem.style.left = pos + "px";
      }
    }

    function checkFishScore(bgname) {
      switch (
        bgname //if bgname matches that of caught fish, gain points once at end of lake
      ) {
        case 'url("visuals/gain20p.png")':
          add_points(20);
          break;
        case 'url("visuals/gain50p.png")':
          add_points(50);
          break;
        case 'url("visuals/lose20p.png")':
          add_points(-20);
          break;
        default:
          break;
      }
    }
  }, 10000);
}
function login() {
  var agecheck = Number(document.getElementById("age").value);
  if (agecheck >= 12) {
    window.location.href = "gofish_page2.html";
  }
}

var game_start = document.getElementById("start");

function gamestart() {
  startTimer();
  hookRotation();
  myMove();
}

// Pause box functions

function pauseGame() {
  if (isPaused) return;
  isPaused = true;
  // Show pause menu
  pauseon();
}

function resumeGame() {
  if (!isPaused) return;
  // Change pause status
  isPaused = false;

  // Hide pause menu
  pauseoff();

  // Continue game
  gamestart();
}

function restartGame() {
  // Reset game status
  isPaused = false;
  // Hide pause menu
  pauseoff();
  // Remove previous saved game
  localStorage.removeItem("points");
  //Reset to new game
  window.location.href = "gofish_page2.html";
}

function exitGame() {
  let answer = confirm("Are you sure you want to exit the game?");
  if (answer) {
    isPaused = true;
    // Return to login page
    window.location.href = "index.html";
  }
}

function pauseon() {
  // Show pause menu
  document.getElementById("pause").style.display = "flex";
}
function pauseoff() {
  // Hide pause menu
  document.getElementById("pause").style.display = "none";
}

document.getElementById("resume_button").addEventListener("click", resumeGame);
document
  .getElementById("restart_button")
  .addEventListener("click", restartGame);
document.getElementById("Exit").addEventListener("click", exitGame);

function upgradeTool(tool, cost) {
  if (points < cost) {
    alert("You don't have enough points!");
    return;
  }
  points -= cost;
  selectedTool = tool;

  //To show the remaining points while going through different html pages
  localStorage.setItem("points", points);
  localStorage.setItem("selectedTool", selectedTool);
  // Update score if it exists
  const scoreDisplay = document.getElementById("score");

  if (scoreDisplay) {
    scoreDisplay.innerHTML = points;
  }
  alert("Tool is now upgraded!");
  updateHook();
}

// Update hook appearance
function updateHook() {
  const hook = document.getElementById("hook");

  if (selectedTool === "item1") {
    hook.style.borderTopColor = "red";
  } else if (selectedTool === "item2") {
    hook.style.borderTopColor = "blue";
  } else if (selectedTool === "item3") {
    hook.style.borderTopColor = "green";
  }
}
const scoreDisplay = document.getElementById("score");

if (scoreDisplay) {
  scoreDisplay.innerHTML = points;
}

const hook = document.getElementById("hook");

if (hook) {
  updateHook();
}
