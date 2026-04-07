var crsr = document.querySelector("#cursor");
var blur = document.querySelector("#cursor-blur");

document.addEventListener("mousemove", function (dets) {
  crsr.style.left = dets.x + "px";
  crsr.style.top = dets.y + "px";
  blur.style.left = dets.x - 250 + "px";
  blur.style.top = dets.y - 250 + "px";
});

var h4all = document.querySelectorAll("#nav h4");
h4all.forEach(function (elem) {
  elem.addEventListener("mouseenter", function () {
    crsr.style.scale = 3;
    crsr.style.border = "1px solid #fff";
    crsr.style.backgroundColor = "transparent";
  });
  elem.addEventListener("mouseleave", function () {
    crsr.style.scale = 1;
    crsr.style.border = "0px solid #95C11E";
    crsr.style.backgroundColor = "#95C11E";
  });
});

gsap.to("#nav", {
  backgroundColor: "#000",
  duration: 0.5,
  height: "110px",
  scrollTrigger: {
    trigger: "#nav",
    scroller: "body",
    start: "top -10%",
    end: "top -11%",
    scrub: 1,
  },
});

gsap.to("#main", {
  backgroundColor: "#000",
  scrollTrigger: {
    trigger: "#main",
    scroller: "body",
    start: "top -25%",
    end: "top -70%",
    scrub: 2,
  },
});

gsap.from("#about-us img,#about-us-in", {
  y: 90,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: "#about-us",
    scroller: "body",
    start: "top 70%",
    end: "top 65%",
    scrub: 1,
  },
});

gsap.from(".card", {
  scale: 0.8,
  duration: 1,
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".card",
    scroller: "body",
    start: "top 70%",
    end: "top 65%",
    scrub: 1,
  },
});

gsap.from("#colon1", {
  y: -70,
  x: -70,
  scrollTrigger: {
    trigger: "#colon1",
    scroller: "body",
    start: "top 55%",
    end: "top 45%",
    scrub: 4,
  },
});

gsap.from("#colon2", {
  y: 70,
  x: 70,
  scrollTrigger: {
    trigger: "#colon1",
    scroller: "body",
    start: "top 55%",
    end: "top 45%",
    scrub: 4,
  },
});

gsap.from("#page4 h1", {
  y: 50,
  scrollTrigger: {
    trigger: "#page4 h1",
    scroller: "body",
    start: "top 75%",
    end: "top 70%",
    scrub: 3,
  },
});

const fcbPlayers = [
  { name: 'Jordi Alba', number: '18', img: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=400&q=80' },
  { name: 'Luis Suarez', number: '9', img: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=400&q=80' },
  { name: 'Leo Messi', number: '10', img: 'https://images.unsplash.com/photo-1551280857-2b9ebf262c51?auto=format&fit=crop&w=400&q=80' },
  { name: 'Neymar Jr.', number: '11', img: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?auto=format&fit=crop&w=400&q=80' },
  { name: 'Gerard Pique', number: '3', img: 'https://images.unsplash.com/photo-1574629810360-7efbb1925536?auto=format&fit=crop&w=400&q=80' }
];

const carouselContainer = document.getElementById('fcb-carousel');
let currentActiveIndex = 2; 

function initFCBCarousel() {
  if (!carouselContainer) return; 

  fcbPlayers.forEach((player, index) => {
    const card = document.createElement('div');
    card.className = 'fcb-card';
    
    card.onclick = () => updateFCBCarousel(index);
    
    card.innerHTML = `
      <img src="${player.img}" alt="${player.name}">
      <div class="fcb-card-info">
        <p>${player.number}</p>
        <h2>${player.name.replace(' ', '<br>')}</h2>
      </div>
    `;
    carouselContainer.appendChild(card);
  });

  updateFCBCarousel(currentActiveIndex);
}

function updateFCBCarousel(newIndex) {
  currentActiveIndex = newIndex;
  const cards = document.querySelectorAll('.fcb-card');
  
  cards.forEach((card, index) => {
    const offset = index - currentActiveIndex;
    const absOffset = Math.abs(offset);
    
    if (offset === 0) {
      card.className = 'fcb-card active';
      card.style.transform = 'translateX(0px) scale(1.1)'; 
      card.style.zIndex = 10;
      card.style.filter = 'brightness(1)';
    } else {
      card.className = 'fcb-card';
      
      const translateX = offset * 180; 
      
      const scale = 1 - (absOffset * 0.15); 
      
      card.style.transform = `translateX(${translateX}px) scale(${scale})`;
      
      card.style.zIndex = 10 - absOffset;
      
      card.style.filter = `brightness(${1 - (absOffset * 0.4)})`;
    }
  });
}

document.addEventListener("DOMContentLoaded", initFCBCarousel);

const ticketContainer = document.querySelector(".tickets-container");
const leftArrow = document.querySelector(".tickets-nav .fa-chevron-left");
const rightArrow = document.querySelector(".tickets-nav .fa-chevron-right");

if (ticketContainer && leftArrow && rightArrow) {
  
  rightArrow.addEventListener("click", () => {
    ticketContainer.scrollBy({
      left: 300, 
      behavior: "smooth"
    });
  });

  leftArrow.addEventListener("click", () => {
    ticketContainer.scrollBy({
      left: -300, 
      behavior: "smooth"
    });
  });
}

const playerContainer = document.querySelector(".players-container");
const playerLeftArrow = document.querySelector(".players-nav .fa-chevron-left");
const playerRightArrow = document.querySelector(".players-nav .fa-chevron-right");

if (playerContainer && playerLeftArrow && playerRightArrow) {
  
  playerRightArrow.addEventListener("click", () => {
    playerContainer.scrollBy({
      left: 400, 
      behavior: "smooth"
    });
  });

  playerLeftArrow.addEventListener("click", () => {
    playerContainer.scrollBy({
      left: -400, 
      behavior: "smooth"
    });
  });
}