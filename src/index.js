/**
 * Game Logic Controller
 * Handles the core game loop, event listeners for user interactions,
 * and state management for scoring and difficulty settings.
 */

const holes = document.querySelectorAll('.hole');
const moles = document.querySelectorAll('.mole');
const startButton = document.querySelector('#start');
const score = document.querySelector('#score');
const timerDisplay = document.querySelector('#timer'); 

const modes = document.querySelectorAll('.mode');

let time = 0;
let timer;
let lastHole = 0;
let points = 0;
let difficulty = "easy";

const audioHit = new Audio("assets/hit.mp3");
const song = new Audio("assets/molesong.mp3");


function randomInteger(min, max) {
  return Math.floor(Math.random()*(max - min)) + min;
}

function changeDifficulty() {
  difficulty = this.textContent.toLowerCase();
  console.log(`Difficulty set to: ${difficulty}`)
  const difficultyDisplay = document.getElementById('current-difficulty');
  difficultyDisplay.textContent = `Current Difficulty: ${this.textContent}`;
}

function setDifficulty(){
 for (let mode of modes) {
  mode.addEventListener('click', changeDifficulty);
  }
}
setDifficulty()

function playAudio(audioObject) {
  audioObject.play();
}

function loopAudio(audioObject) {
  audioObject.loop = true;
  playAudio(audioObject);
}

function stopAudio(audioObject) {
  audioObject.pause();
}

function play(){
  playAudio(song);
}

function setDelay(difficulty) {
  if (difficulty === "easy") {
    return 1500;
  } else if (difficulty === "normal") {
    return 1000; 
  } else {
    return randomInteger(600,1200);
  }
}

function chooseHole(holes) {
  let randomHoleIndex = randomInteger(0, 8);
  let hole = holes[randomHoleIndex];
  if (hole === lastHole) {
    return chooseHole(holes);
  }
  lastHole = hole;
  return hole;
}

function gameOver() {
  if (time > 0) {
    timeoutID = showUp()
    return timeoutID
  } else {
    let gameStopped = stopGame()
    return gameStopped;
  }
  
}

function showUp() {
  let delay = setDelay(difficulty); 
  const hole = chooseHole(holes);  
  return showAndHide(hole, delay);
}


function showAndHide(hole, delay){
  toggleVisibility(hole)
  const timeoutID = setTimeout(() => {
    toggleVisibility(hole)
    gameOver();
  }, delay);
  return timeoutID;
}


function toggleVisibility(hole){
  hole.classList.toggle("show");
  return hole;
}

function updateScore() {
  points++;
  score.textContent = points;
  return points;
}


function clearScore() {
  points = 0;
  score.textContent = points;
  return points;
}

function updateTimer() {
  if (time > 0){
    time -= 1;
    timerDisplay.textContent = time;
  }
  return time;
}


function startTimer() {
  timer = setInterval(updateTimer, 1000);
  return timer;
}


function whack(event) {
  playAudio(audioHit);
  updateScore()
  return points;
}


function setEventListeners(){
 for (let mole of moles) {
  mole.addEventListener('click', whack)
 }
  return moles;
}

function setDuration(duration) {
  time = duration;
  return time;
}

function stopGame(){
  clearInterval(timer);
  return "game stopped";
}


function startGame(){
  clearScore();
  stopGame();
  setDuration(10);
  setEventListeners();
  startTimer();
  showUp();
  return "game started";
}


startButton.addEventListener("click", startGame);


