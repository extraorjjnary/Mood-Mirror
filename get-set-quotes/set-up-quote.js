import { closingBtn } from "../script.js";

export function setUpQuote(quoteArray) {
  const sendButton = document.querySelector('.js-send-bar');
  const inputType = document.querySelector('.js-input');
  const displayBox = document.querySelector('.js-quote-display');

  sendButton.addEventListener('click', (event) => {
    event.preventDefault();

    const container = document.querySelector('.js-mood-container');

    container.classList.add('is-entering-word');

    const userInput = inputType.value.trim().toLowerCase();


    if (!userInput) {
      displayBox.innerHTML = '';
      displayBox.classList.remove('quote-display');
      return;
    }
    
    displayBox.classList.add('quote-display');

    const matched = quoteArray.slice(1).find((response) => {
      return response.keywords.some((keyword) => {
        return userInput.includes(keyword);
      });
    });

    displayBox.innerHTML = matched ? matched.quote : quoteArray[0].quote;

  });

  closingBtn();
  
}
