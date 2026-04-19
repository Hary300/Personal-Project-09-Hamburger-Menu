const hamburgerBtn = document.querySelector('.hamburger-button');
const container = document.querySelector('.menu-container');
hamburgerBtn.addEventListener('click', function () {
  container.classList.toggle('open');
});

document.addEventListener('click', function (event) {
  if (!event.target.closest('.menu-container')) {
    container.classList.remove('open');
  }
});
