'use strict';
// DOM MANUPULATION > structured reprisentation of html documents. basicaly a tool used to stlyle, acess and manipulate HTML documents

//D = document
//O = object
//M = model
/*
console.log(document.querySelector('.message').textContent);


console.log(document.querySelector('.message'));

document.querySelector('.number').textContent = 13;


document.querySelector('.guess').value = 23;
console.log(document.querySelector('.guess').value);
*/
let secreatNumber = Math.trunc(Math.random() * 20 + 1);

let score = 20;
let highscore = 0;

//WHEN YOU WANT TO RESTART
const again = document.querySelector('.again');

const inputAgain = function () {
  const againbtn = document.querySelector('.again');

  if (againbtn) {
    score = 20;
    document.querySelector('.message').textContent = 'Start guessing...';

    document.querySelector('.message').style.backgroundColor = '#094e0c';
    document.querySelector('body').style.backgroundColor = '#094e0c';
    secreatNumber = Math.trunc(Math.random() * 20 + 1);

    document.querySelector('.guess').value = '';

    document.querySelector('.number').textContent = '?';

    document.querySelector('.number').style.width = '15rem';

    document.querySelector('.score').textContent = score;
  }
};
// AGAIN KEY AND CLICK
again.addEventListener('click', inputAgain);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    again.click();
  }
});

//WHEN YOU CHECK YOUR INPUT
const button = document.querySelector('.check');
const input = document.querySelector('.guess');

const checkFunction = function () {
  const guessIt = Number(document.querySelector('.guess').value);
  console.log(typeof guessIt);

  //WHEN THERES NO INPUT
  if (!guessIt) {
    document.querySelector('.message').textContent = 'PUT IN A NUMBER :( ';

    //WHEN PLAYER GUESSES RIGHT
  } else if (guessIt === secreatNumber) {
    document.querySelector('.message').textContent = ' WARM (correct)!!';

    document.querySelector('.number').textContent = secreatNumber;

    document.querySelector('body').style.backgroundColor = '#9acd32';
    document.querySelector('.message').style.backgroundColor = '#333333';
    document.querySelector('.number').style.width = '40rem';

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }

    //WHEN PLAYER INPUT IS HIGHER
  } else if (guessIt > secreatNumber) {
    if (score > 0) {
      document.querySelector(
        '.message'
      ).textContent = `TOO HOT(should've gone lower)!!`;

      document.querySelector('body').style.backgroundColor = '#ff5100';
      document.querySelector('.message').style.backgroundColor = '#ff5100';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector(
        '.message'
      ).textContent = `YOU'VE RANNOUT OF POINTS!!`;
    }

    //WHEEN PLAYER INPUT IS LOWER
  } else if (guessIt < secreatNumber) {
    if (score > 0) {
      document.querySelector('.message').textContent = `TOO COLD (sub zero)!!`;
      document.querySelector('.message').style.backgroundColor = '#3779b8';

      document.querySelector('body').style.backgroundColor = '#3779b8';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector(
        '.message'
      ).textContent = `YOU WASTED YOU'RE POINTS!!`;
    }
  }
};
// CHECK AND GUESS CLICK AND KEYS
button.addEventListener('click', checkFunction);

input.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    checkFunction();
  }
});
