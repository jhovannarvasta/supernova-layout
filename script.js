const navListButton = document.getElementById('navListButton');
const navUserButton = document.getElementById('navUserButton');
const navList = document.getElementById('navList');
const navUser = document.getElementById('navUser');
const iconPath = navListButton.querySelector('path');

const ICON_MENU = 'M3 18v-2h18v2zm0-5v-2h18v2zm0-5V6h18v2z';
const ICON_CLOSE = 'M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6z';

navListButton.addEventListener('click', () => {
    navUser.classList.remove('nav__user--active');

    if (navList.classList.contains('nav__list--active')) {
        navList.classList.remove('nav__list--active');
        iconPath.setAttribute('d', ICON_MENU);
    } else {
        navList.classList.add('nav__list--active');
        iconPath.setAttribute('d', ICON_CLOSE);
    }
});

navUserButton.addEventListener('click', () => {
    navList.classList.remove('nav__list--active');
    iconPath.setAttribute('d', ICON_MENU);

    if (navUser.classList.contains('nav__user--active')) {
        navUser.classList.remove('nav__user--active');
    } else {
        navUser.classList.add('nav__user--active');
    }
});
