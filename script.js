const cards = document.querySelectorAll('.brands__list .brands__item');
const toggleBtn = document.querySelector('.brands__toggle');

let expanded = false;

function getVisibleCount() {

    if (window.innerWidth >= 1120) {
        return 8;
    }

    if (window.innerWidth >= 768) {
        return 6;
    }

    return cards.length;
}

function collapseCards() {

    const visibleCount = getVisibleCount();

    cards.forEach((card, index) => {

        if (index < visibleCount) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }

    });

    toggleBtn.innerHTML = '<img src="img/Expand Icon.png" class="brands__toggle-icon" alt="" style="transform: rotate(0deg);">Show all';
    expanded = false;
}

function expandCards() {

    cards.forEach(card => {
        card.style.display = 'flex';
    });

    toggleBtn.innerHTML = '<img src="img/Expand Icon.png" class="brands__toggle-icon" alt="" style="transform: rotate(180deg);">Hide';
    expanded = true;
}

if (window.innerWidth >= 768) {
    collapseCards();
}

toggleBtn.addEventListener('click', () => {

    if (expanded) {
        collapseCards();
    } else {
        expandCards();
    }

});

window.addEventListener('resize', () => {

    if (!expanded && window.innerWidth >= 768) {
        collapseCards();
    }

});

// console.log('JS loaded');
// console.log(typeof Swiper);

if (window.innerWidth < 768) {

    new Swiper('.brands-slider', {

        slidesPerView: 1.2,

        spaceBetween: 16,

        pagination: {
            el: '.swiper-pagination',
            clickable: true
        }

    });

}