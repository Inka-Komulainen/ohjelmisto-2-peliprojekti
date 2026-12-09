"use strict";
let isPaused = false;
let isCatching = false;
let isOverlap = null;
let returningSpeed = 1; // normal speed is 1px/millisecond, increase to make faster
let timer = null;
let selectedTool = localStorage.getItem("selectedTool") || "default";
let level = Number(localStorage.getItem("level")) || 1; // set level here
let points = Number(localStorage.getItem("points")) || 0;
let balance = Number(localStorage.getItem("balance")) || 0; // set balance here
let targetpoints = Number(localStorage.getItem("targetpoints")) || 100; // set target points here
let time = 30; // set time here

let catcher = document.getElementById("hookcatcher");
function moveCatcher() { // moves the small circle to be at the end of the fishing rod while catching, the circle is the hit box of the fishing rod
  const hookBorder = hook.getBoundingClientRect();
  catcher.style.top = hookBorder.bottom-hookBorder.top +60+ "px";
  if (hookBorder.right > window.innerWidth/2 +5) {
    catcher.style.left = hookBorder.right - hookBorder.left + document.getElementById("lake").clientWidth/2 -5 + "px";
  } else {
    catcher.style.left = hookBorder.left - hookBorder.right + document.getElementById("lake").clientWidth/2+ "px";
  }
}


// hook code starts here
function checkOverlap() {
  const hookBorder = catcher.getBoundingClientRect();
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
        if (id === "smallfish") {
          fish.style.backgroundImage = 'url("visuals/gain20p.png")';
          fish.style.transform = "scaleX(1)"; //if picture were flipped due to swimming direction, flip to correct direction
          fish.classList.remove("fish"); //cannot be caught anymore
          return 1;
        } else if (id === "mediumfish") {
          fish.style.backgroundImage = 'url("visuals/lose20p.png")';
          fish.style.transform = "scaleX(1)";
          fish.classList.remove("fish");
          return 2;
        } else if (id === "bigfish") {
          fish.style.backgroundImage = 'url("visuals/gain50p.png")';
          fish.style.transform = "scaleX(1)";
          fish.classList.remove("fish");
          return 3;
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
      catcher.classList.remove("catcher");
      hook.classList.remove("reel"); //check that style matches
      hook.classList.add("triangle-down");
      isCatching = false;
      hookRotation();
      return;
    }
    // Set return speed depending on selected tool
    if (selectedTool === "item1") {
      returningSpeed = 2;
    } else if (selectedTool === "item2") {
      returningSpeed = 3;
    } else if (selectedTool === "item3") {
      returningSpeed = 3.9;
    } else {
      returningSpeed = 1;
    }

    if (reelLength >= 550) {
      // insert here at which point reel returns
      touchBorder = true;
    }
    //Move the reel
    if (touchBorder === false) {
      catcher.classList.add("catcher");
      if (selectedTool == "item1") {
        reelLength += 2;
      } else if (selectedTool == "item2") {
        reelLength += 3;
      } else if (selectedTool == "item3") {
        reelLength += 3.9;
      } else {
        reelLength += 1;
      }
      moveCatcher();
    } else {
      reelLength -= returningSpeed;
      moveCatcher();
    }

    if (touchBorder == false) {
      isOverlap = checkOverlap(); // checks if hook and fish elements are overlapping

      if (isOverlap !== false && isOverlap !== null) {
        if (isOverlap == 1) {
          add_points(20);
        } else if (isOverlap == 2) {
          add_points(-20);
        } else if (isOverlap == 3) {
          add_points(50);
        }
        // Start returning immediately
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
    
    if (level < 4) {
      levelUp();
    }
  }
}

function levelUp() {
  level += 1;
  targetpoints += 100;
  balance += points;
  if (level < 4) {
    alert(
            "🎯 Target Hit!\n" +
            "🚀 Level Up! You are now at Level " + level + "\n" +
            "🏆 You earned : " + "+" +points + " points!\n" +
            "🪝 Go to update your fish hook in tools! " 
            
    );
  }
  points = 0; // Reset points for the new level
  if (level == 4) {
    //alert("You win! You have completed all levels!");
    isPaused = true;
    document.getElementById("endgame").style.display = "flex";
    localStorage.removeItem("level");
    localStorage.removeItem("targetpoints");
    localStorage.removeItem("points");
    localStorage.removeItem("balance");
    return;
  }
  localStorage.setItem("level", level);
  localStorage.setItem("targetpoints", targetpoints);
  localStorage.setItem("points", points);
  localStorage.setItem("balance", balance);
  restartLevel();
}

function restartLevel() {
  // Stop the timer
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
  // Reset game status
  isPaused = false;
  isCatching = false;
  isOverlap = null;
  // Reset time
  time = 30;
  localStorage.removeItem("points");
  window.location.href = "gofish_page2.html";
}

function hookRotation() {
  let degree = 0;
  let timesLeft = 0;
  let timesRight = 0;
  var rotator = setInterval(function () {
    if (isPaused || time === 0) return;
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
  }, 7.5);

  var gameScreen = document.getElementById("lake"); //stops the rotation when gamescreen clicked
  gameScreen.addEventListener("click", (event) => {
    clearInterval(rotator);
    if (isCatching == false) {
      hookCatch();
    }
    isCatching = true;
  });
}

function startTimer() {
  if (timer !== null) {
    clearInterval(timer); // Clear any existing timer before starting a new one
  }
  time = 30; // Reset time to 30 seconds
  timer = setInterval(function () {
    if (isPaused) return;
    let timerDisplay = document.getElementById("timer"); //make sure the id matches in final html
    timerDisplay.innerHTML = time + "s";
    time -= 1;
    if (time < 0) {
      // time over
      clearInterval(timer);
      timerDisplay.innerHTML = "time over!";
      alert("Game Over😞 — Play Again!");
      restartLevel();
    }
  }, 1000);
}

function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

let fishCall = null;
var id = null;
function myMove() {
  const smallfish = {
    //information for every fish, with height and position information as well as id
    id: "smallfish",
    speed: 5,
    maxheight: 440,
    finpos: 887,
  };
  const mediumfish = {
    id: "mediumfish",
    speed: 3.5,
    maxheight: 413,
    finpos: 835,
  };
  const bigfish = {
    id: "bigfish",
    speed: 2,
    maxheight: 406,
    finpos: 713,
  };

  const fishlist = [smallfish, mediumfish, bigfish]; //every fish listed for random selection
  fishCall = setInterval(function () {
    if (time <= 0 || isPaused) {
      return; //if out of time or paused stop the production of fish temporarily
    }

    const fishselect = fishlist[getRandomInt(0, 3)];

    var elem = document.createElement("div");
    elem.id = `${fishselect.id}`;
    elem.classList.add("fish");
    var parent = document.getElementById("lake");
    parent.appendChild(elem);
    elem.style.top = getRandomInt(0, `${fishselect.maxheight}`) + "px";
    const rightorleft = getRandomInt(0, 2);

    switch (rightorleft) {
      case 0:
        var pos = 0; //start from very leftmost position
        id = setInterval(moveright, `${fishselect.speed}`);
        break;

      case 1:
        var pos = `${fishselect.finpos}`; //start from the very rightmost position
        elem.style.transform = "scaleX(-1)";
        id = setInterval(moveleft, `${fishselect.speed}`);
    }

    function moveright() {
      // for pause and resume fish movements
      if (isPaused || time === 0) return;
      if (pos == `${fishselect.finpos}`) {
        //if fish position close enough to edge, get rid of element
        elem.style.display = "none";
      } else {
        pos++;
        elem.style.left = pos + "px";
      }
    }
    function moveleft() {
      // for pause and resume fish movements
      if (isPaused || time === 0) return;
      if (pos == 0) {
        elem.style.display = "none";
      } else {
        pos--;
        elem.style.left = pos + "px";
      }
    }
  }, 1000);
}

function login() {
  var agecheck = Number(document.getElementById("age").value);
  if (agecheck >= 12) {
  localStorage.removeItem("points");
  localStorage.removeItem("targetpoints");
  localStorage.removeItem("level");
  localStorage.removeItem("selectedTool");
    window.location.href = "gofish_page2.html";
  }
}

var game_start = document.getElementById("start");

const gameStartButton = document.getElementById("start");
gameStartButton.addEventListener("click", function () {
  gameStartButton.disabled = true;
});

function gamestart() {
  myMove();
  startTimer();
  hookRotation();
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

  //gamestart();
}

function restartGame() {
  // Reset game status
  isPaused = false;
  // Hide pause menu
  pauseoff();
  // Remove previous saved game
  localStorage.removeItem("balance")
  localStorage.removeItem("points");
  localStorage.removeItem("targetpoints");
  localStorage.removeItem("level");
  localStorage.removeItem("selectedTool");
  //localStorage.removeItem("timer");
  //Reset to new game
  window.location.href = "gofish_page2.html";
}

function exitGame() {
  let answer = confirm("Are you sure you want to exit the game?");
  if (answer) {
    isPaused = true;  
  localStorage.removeItem("points");
  localStorage.removeItem("targetpoints");
  localStorage.removeItem("level");
  localStorage.removeItem("selectedTool");
  localStorage.removeItem("balance");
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

document
  .getElementById("restart_button1")
  .addEventListener("click", restartGame);

document.getElementById("Exit1").addEventListener("click", exitGame);

function upgradeTool(tool, cost) {
  if (balance < cost) {
    alert("You don't have enough points!");
    return;
  }
  balance -= cost;
  selectedTool = tool;

  //To show the remaining points while going through different html pages
  localStorage.setItem("balance", balance);
  localStorage.setItem("selectedTool", selectedTool);
  // Update score if it exists
  const scoreDisplay = document.getElementById("balance");

  if (scoreDisplay) {
    scoreDisplay.innerHTML = balance;
  }
  alert("Tool is now upgraded!");
  updateHook();
}

// Update hook appearance
function updateHook() {
  const hook = document.getElementById("hook");

  if (selectedTool === "item1") {
    hook.style.borderTopColor = "#306A23";
    catcher.style.backgroundColor = "#51b83a";
  } else if (selectedTool === "item2") {
    hook.style.borderTopColor = "#3A6ED0";
    catcher.style.backgroundColor = "#3f84f3";
  } else if (selectedTool === "item3") {
    hook.style.borderTopColor = "#F40303";
    catcher.style.backgroundColor = "#F40303";
  }
}
const balanceDisplay = document.getElementById("balance");

if (balanceDisplay) {
  balanceDisplay.innerHTML = balance;
}

const targetDisplay = document.getElementById("target");

if (targetDisplay) {
  targetDisplay.innerHTML = targetpoints;
}
const levelDisplay = document.getElementById("level");

if (levelDisplay) {
  levelDisplay.innerHTML = level;
}
const scoreDisplay = document.getElementById("score");

if (scoreDisplay) {
  scoreDisplay.innerHTML = points;
}

const hook = document.getElementById("hook");

if (hook) {
  updateHook();
}

async function sendData(){
const data = {
  body: JSON.stringify({
    userlevel: level,
    userbalance: balance,
    userupgrages: selectedTool,
    usertarget: targetpoints
  }),
  method: "POST",
  headers: {
    "content-type": "application/json",
},
};

try {
  const response = await fetch("/userinfo.json", data);
  if (!response.ok) throw new Error ("virheellinen syöte!");
    console.log(data)
  const json = await response.json();
  console.log("result", json);
} catch (e) {
  console.log("error", e);
}
};

function save_game(){
  sendData()
  resumeGame()
}

function load_game(){
  loadData()
  resumeGame()
}

  async function loadData(){
  const url = '/userinfo.json';
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('response status: ${response.status}');
    }
    const load = await response.json();
    localStorage.setItem("selectedTool", load.userupgrages);
    localStorage.setItem("balance", load.userbalance);
    localStorage.setItem("level", load.userlevel);
    localStorage.setItem("targetpoints", load.usertarget);
    window.location.href = "gofish_page2.html"
    console.log(load);
  } catch (error) {
    console.error(error.message);
  }
}

