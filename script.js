import dayjs from 'https://cdn.jsdelivr.net/npm/dayjs@1.11.13/+esm';

function landToCorrectPage() {
  const emojis = document.querySelectorAll('.js-emotion');
  emojis.forEach((emoji) => {
    emoji.addEventListener('click', () => {
      const emotion = emoji.dataset.emotion;

      window.location.href = `emotion-pages/${emotion}.html`;
    });
  });
}

landToCorrectPage();


function displayCurrentDayTime() {
  const day = dayjs().format('MMMM D, h:mm A');
  document.querySelector('.js-current-time').innerHTML = day;
}

displayCurrentDayTime();


export function closingBtn() {
  const sendButton = document.querySelector('.js-send-bar');
  const inputType = document.querySelector('.js-input');

  document.querySelector('.js-close-button').addEventListener('click', () => {
    const container = document.querySelector('.js-mood-container');
    container.classList.remove('is-entering-word');

    if (inputType !== '') {
      inputType.value = '';
      inputType.focus();
    }
  });

  document.body.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const container = document.querySelector('.js-mood-container');
      container.classList.remove('is-entering-word');

      if (inputType !== '') {
        inputType.value = '';
        inputType.focus();
      }
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  const inputElement = document.querySelector('.js-input');
  if (inputElement !== null) {
    inputElement.focus();
  }
});

