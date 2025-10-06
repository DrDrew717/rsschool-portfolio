/* Burger menu */

const burgerMenuOpenButton = document.querySelector('.burger-button-box');
const burgerMenu = document.querySelector('.burger-navi');
const body = document.querySelector('body');
const naviItems = document.querySelectorAll('.burger-navi li a');
const lines = document.querySelectorAll('.burger-button');

burgerMenuOpenButton.addEventListener('click', () => {
  burgerMenu.classList.toggle('open-menu');
  body.classList.toggle('no-scroll');
  lines.forEach((item, index) => {
    item.classList.toggle(`cross${index + 1}`);
  })
})

naviItems.forEach((item) => {
  item.addEventListener('click', function(event) {
    burgerMenu.classList.remove('open-menu');
    body.classList.remove('no-scroll');
    lines.forEach((item, index) => {
      item.classList.remove(`cross${index + 1}`);
    })

    event.preventDefault();
    setTimeout(() => {
      window.location.href = item.href;
    }, 300);
  })
})

/* Modals */

const packageButtons = document.querySelectorAll('.package-button');
const modalContainer = document.querySelector('.modal-container');
const modal = document.querySelector('.modal');
const closeModalButton = document.querySelector('.button-close-modal');
const bookButton = document.querySelector('.book-button-modal');

packageButtons.forEach((item) => {
  item.addEventListener('click', () => {
    modalContainer.style.display = 'flex';
    body.classList.add('no-scroll');
  })
})

closeModalButton.addEventListener('click', () => {
  modalContainer.style.display = 'none';
  body.classList.remove('no-scroll');
})

modalContainer.addEventListener('click', (event) => {
  if (!modal.contains(event.target)) {
    modalContainer.style.display = 'none';
    body.classList.remove('no-scroll');
  }
});

/* to prevent page scroll after clicking on "BOOK NOW" button, while it haven't got her own func */

bookButton.addEventListener('click', (event) => {
  console.log('it was click');
  event.preventDefault();
})

/* FAQ accordions */

const faqItems = document.querySelectorAll('.faq-wrapper');
let activeIndex = localStorage.getItem('activeAnswerIndex');

if(activeIndex) {
  faqItems[Number(activeIndex)].lastElementChild.classList.add('shown-answer');
  faqItems[Number(activeIndex)].firstElementChild.querySelector('.faq-button-box .cross-line2').classList.add('cross-line-rotate');
} else if (activeIndex === '') {
  console.log('LocalStorage stores the closed state of all accordions! If you need default state of accordions open first answer or clean LocalStorage!')
} else {
  faqItems[0].lastElementChild.classList.add('shown-answer');
  faqItems[0].firstElementChild.querySelector('.faq-button-box .cross-line2').classList.add('cross-line-rotate');
}

faqItems.forEach((item, index) => {
  item.firstElementChild.addEventListener('click', () => {
    if(item.lastElementChild.classList.contains('shown-answer')) {
      item.lastElementChild.classList.remove('shown-answer');
      item.firstElementChild.querySelector('.faq-button-box .cross-line2').classList.remove('cross-line-rotate');
    } else {
      faqItems.forEach((item) => { 
        item.lastElementChild.classList.remove('shown-answer');
        item.firstElementChild.querySelector('.faq-button-box .cross-line2').classList.remove('cross-line-rotate');
      })
      item.lastElementChild.classList.add('shown-answer');
      item.firstElementChild.querySelector('.faq-button-box .cross-line2').classList.add('cross-line-rotate');
    }

    if(item.lastElementChild.classList.contains('shown-answer')){
      localStorage.setItem('activeAnswerIndex', index);
    } else {
      localStorage.setItem('activeAnswerIndex', '');
    }
  })
})

/* Portfolio section slider */

const container = document.querySelector('.gallery-container');
const gallery = document.querySelector('.gallery');
console.log(container.clientWidth, gallery.clientWidth);

let shift = 0;
let isGalleryMove = false;
let cursorPosition = 0;

function moveGallery() {
  if (!isGalleryMove) return;

  const width = container.clientWidth;
  let containerPadding = 0;

  if (width < 1440) {
    containerPadding = (1440 - width) / 2;
  }

  if (cursorPosition <= width * 0.3 && shift < (1240 + containerPadding)) {
    shift += 3;
    if (shift > (1240 + containerPadding)) {
      shift = 1240 + containerPadding;
    };
    gallery.style.transform = `translateX(${shift}px)`;
  } else if (cursorPosition > (width - width * 0.3) && shift > (-1240 - containerPadding)) {
    shift -= 3;
    if (shift < (-1240 - containerPadding)) {
      shift = -1240 - containerPadding;
    };
    gallery.style.transform = `translateX(${shift}px)`;
  } else {
    isGalleryMove = false;
  }

  requestAnimationFrame(moveGallery);
}

if (!window.matchMedia('(pointer: coarse)').matches) {
  container.addEventListener('mousemove', (event) => {
    cursorPosition = event.clientX;
    if (!isGalleryMove) {
      isGalleryMove = true;
      requestAnimationFrame(moveGallery);
    }
  });

  container.addEventListener('mouseleave', () => {
    isGalleryMove = false;
  });
}

/* for touch screens */
let firstTouch;
let y = 0;
let w = (gallery.scrollWidth - container.clientWidth + 40)/2;

container.addEventListener('touchstart', (target) => {
  firstTouch = target.touches[0].clientX;
});

container.addEventListener('touchmove', (target) => {
  let path = firstTouch - target.touches[0].clientX;
  console.log(container.clientWidth, gallery.scrollWidth, w);

  if (Math.abs(y - path) < w) {
    gallery.style.transform = `translateX(${y - path}px)`;
  } else {
    if (y > 0) {
      gallery.style.transform = `translateX(${w}px)`;
      y = w;
    } else if (y < 0) {
      gallery.style.transform = `translateX(${-w}px)`;
      y = -w;
    }
  }
});

container.addEventListener('touchend', (target) => {
  let path = firstTouch - target.changedTouches[0].clientX;

  if (Math.abs(y - path) < w) {
    gallery.style.transform = `translateX(${y - path}px)`;
    y = y - path;
  } else {
    if (y > 0) {
      gallery.style.transform = `translateX(${w}px)`;
      y = w;
    } else if (y < 0) {
      gallery.style.transform = `translateX(${-w}px)`;
      y = -w;
    }
  }
  console.log(y);
});
