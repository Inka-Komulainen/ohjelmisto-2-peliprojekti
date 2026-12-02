"use strict";
let isPaused = false;

let timer = null;
let points = 0;
let targetpoints = 100; // set target points here
let time = 30; // set time here
let selectedTool = "default";
// hook code starts here
function checkOverlap(hook) {
  const hookBorder = hook.getBoundingClientRect();
  const fishBorder = fish.getBoundingClientRect(); // check that this matches
  }

  return !(
    hookBorder.top > fishBorder.bottom ||
    hookBorder.bottom < fishBorder.hookBorder.right < fishBorder.left ||
    top ||
    hookBorder.left > fishBorder.right
  );
}

function hookCatch() {
  let hook = document.getElementById("hook");
  hook.classList.remove("triangle-down"); // check that style matches
  hook.classList.add("reel");
  

  let reelLength = 4;
  let touchBorder = false;

  const reel = setInterval(function () {
    hook.style.height = reelLength + "px";

    if (reelLength < 4) {
      // when reel is back at starting position, it starts the rotation again
      clearInterval(reel);
      hook.classList.remove("reel"); //check that style matches
      hook.classList.add("triangle-down");
      hookRotation();
    }

    if (reelLength == 550) {
      // insert here at which point reel returns
      touchBorder = true;
    }

    if (touchBorder == false && selectedTool === "item1") {
            reelLength += 2; // reeling speed adjust here
      } else {
            reelLength -= 2; // reeling speed adjust here
      }
    if (touchBorder == false && selectedTool === "item3") {
            reelLength += 3; // reeling speed adjust here
      } else {
            reelLength -= 3; // reeling speed adjust here
      }

    if (touchBorder == false && selectedTool !== "item1" && selectedTool !== "item3") {
      reelLength += 1; // reeling speed adjust here
    } else {
      reelLength -= 1; // reeling speed adjust here
    }
    


    let isOverlap = checkOverlap(hook); // checks if hook and fish elements are overlapping
    if (isOverlap == true) {
      // insert here what happens when fish is caught
<<<<<<< Updated upstream
      touchBorder = true;
=======
      if (fish.id === "smallfish") {
      add_points(10); // add points for the caught fish
    }else if (fish.id === "mediumfish") {
      add_points(20); // add points for the caught fish
    }else if (fish.id === "bigfish") {
      add_points(30); // add points for the caught fish
    } 
     
>>>>>>> Stashed changes
    }
  }, 1);
}

function add_points(number) {
  if (points >= targetpoints) {
    alert("You have reached the target points!");
    return;
  }
    points += number;
    document.getElementById("score").innerHTML = points;
}


function hookRotation() {
  let degree = 0;
  let timesLeft = 0;
  let timesRight = 0;
  var rotator = setInterval(function () { // please keep here and as var, breaks code otherwise :'D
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
    hookCatch();
  });
}
// hook code ends here

function startTimer() {
  if (timer !== null)
    return;
  timer = setInterval(function () {
    if (isPaused) 
        return;
    let timerDisplay = document.getElementById("timer"); 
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
function myMove() {
  const smallfish = {
    //information for every fish, with height and position information as well as id
    id: "smallfish",
    speed: 2,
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
    speed: 5,
    maxheight: 406,
    finpos: 713,
  };

  const fishlist = [smallfish, mediumfish, bigfish]; //every fish listed for random selection

  const fishselect = fishlist[getRandomInt(0, 3)];

  var elem = document.createElement("div");
  elem.id = `${fishselect.id}`;
  elem.classList.add('fish');
  var parent = document.getElementById("lake");
  parent.appendChild(elem);
  elem.style.top = getRandomInt(0, `${fishselect.maxheight}`) + "px";
  const rightorleft = getRandomInt(0,2);
  
  switch (rightorleft) {
    case 0:
      var pos = 0; //start from very leftmost position
      id = setInterval(moveright, `${fishselect.speed}`);
      break
    
    case 1:
      var pos = `${fishselect.finpos}`; //start from the very rightmost position
      elem.style.transform = 'scaleX(-1)';
      id = setInterval(moveleft, `${fishselect.speed}`);
  }
  
  function moveright() {
    // for pause and resume fish movements
     if (isPaused) 
        return;
    if (pos == `${fishselect.finpos}`) {
      //if fish position close enough to edge, get rid of element
      parent.removeChild(elem);
      
    } else {
      pos++;
      elem.style.left = pos + "px";
    }
  }
  function moveleft() {
     // for pause and resume fish movements
     if (isPaused) 
        return;
    if (pos == 0) {
      parent.removeChild(elem);
      
    } else {
      pos--;
      elem.style.left = pos + "px";
    }
  }
}

    function login(){
    var agecheck = Number(document.getElementById("age").value);
    if (agecheck >= 12) {
    window.location.href="gofish_page2.html"
    }
}

var game_start = document.getElementById('start')

function gamestart(){
  myMove();
  startTimer();
  hookRotation();
}



// Pause box functions

function pauseGame() {
    if (isPaused) 
        return;
    isPaused = true;
    // Show pause menu
    pauseon();
  
}

function resumeGame() {
  
   if (!isPaused) 
        return;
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
    localStorage.removeItem("GoFish"); 
    //Reset to new game
    window.location.href = "gofish_page2.html";
  
}

function exitGame() {
    let answer = confirm(
        "Are you sure you want to exit the game?"
    );
    if (answer) {
       
        isPaused = true;
        // Return to login page
        window.location.href = "index.html";
    }
}

function pauseon(){
  // Show pause menu
    document.getElementById("pause").style.display = "block";
}
function pauseoff(){
  // Hide pause menu
    document.getElementById("pause").style.display = "none";
}

document.getElementById("resume_button").addEventListener(
    "click", resumeGame);
document.getElementById("restart_button").addEventListener(
    "click", restartGame);
document.getElementById("Exit").addEventListener(
    "click", exitGame);


function upgradeTool(tool, cost) {
    // Check if player has enough points
    if (points < cost) {
        alert("You don't have enough points!");
        return;
    }
    points -= cost;
    selectedTool = tool;
    // Update score on screen
    document.getElementById("score").innerHTML = points;
    // Update hook appearance
    updateHook();
    // Save game progress
    //game_save();
    alert("Tool is upgraded!");
}


// Update hook appearance
function updateHook() {
    const hook = document.getElementById("hook");
    if (selectedTool === "item1") {
        hook.innerHTML = `<div style=
 "width: 0;
  height: 0;
  border-left: 25px solid transparent;
  border-right: 25px solid transparent;
  border-top: 50px solid #d11a1a;
  transform: rotate(0deg);"></div>`;

    } else if (selectedTool === "item2") {
        hook.innerHTML = `<div style=
 "width: 0;
  height: 0;
  border-left: 25px solid transparent;
  border-right: 25px solid transparent;
  border-top: 50px solid #555;
  transform: rotate(0deg);"></div>`;
    } else if (selectedTool === "item3") {
        hook.innerHTML = `<div style=
 "width: 0;
  height: 0;
  border-left: 25px solid transparent;
  border-right: 25px solid transparent;
  border-top: 50px solid #1fab1d;
  transform: rotate(0deg);"></div>`;
    } else {
        hook.innerHTML = "";
    }
}

