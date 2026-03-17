"use strict";

const adviceTitle = document.querySelector("h1");
const quoteText = document.querySelector(".quote-text");
const container = document.querySelector(".container");
const titleTextContainer = document.querySelector(".title-text");
const quoteContainer = document.querySelector(".quote-container");
const dice = document.querySelector(".dice-cube");
console.log(quoteText.textContent);

const getAdviceData = function () {
  fetch("https://api.adviceslip.com/advice")
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      //   TODO;
      // update DOM here
      //looping thru the object properties and values
      for (const [id, advice] of Object.entries(data.slip)) {
        adviceTitle.textContent = `Advice #${data.slip.id}`;
        quoteText.textContent = `"${data.slip.advice}"`;
      }
    });
};

document.addEventListener("DOMContentLoaded", getAdviceData);
dice.addEventListener("click", getAdviceData);
