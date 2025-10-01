/* Burger menu */

const burgerMenuOpenButton = document.querySelector('.burger-button');
const burgerMenu = document.querySelector('.burger-navi');
const body = document.querySelector('body');
const naviItems = document.querySelectorAll('.burger-navi li a');

burgerMenuOpenButton.addEventListener('click', () => {
  burgerMenu.classList.toggle('open-menu');
  body.classList.toggle('no-scroll');
})

naviItems.forEach((item) => {
  item.addEventListener('click', function(event) {
    burgerMenu.classList.remove('open-menu');
    body.classList.remove('no-scroll');

    event.preventDefault();
    setTimeout(() => {
      window.location.href = item.href;
    }, 200);
  })
})

/* Modals */

const packageButtons = document.querySelectorAll('.package-button');
const modalWindow = document.querySelector('.modal-container');
console.log(modalWindow);

packageButtons.forEach((item) => {
  item.addEventListener('click', () => {
    modalWindow.style.display = 'flex';
    body.classList.add('no-scroll');
  })
})

/* FAQ accordions */

const faqHeaders = document.querySelector('.question-wrapper');
const faqAnswers = document.querySelector('.faq-answer');
/*
faqHeaders.forEach((item) => {
  item.addEventListener('click', () => {
    
  })
})
*/






