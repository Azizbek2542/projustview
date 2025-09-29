const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,

  pagination: {
    el: '.swiper-pagination',
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },

  speed: 800,
});


window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.nav-container');
    if (window.scrollY > 0) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
});


const hamburger = document.getElementById('hamburger');
function toggleMenu() {
  hamburger.classList.toggle('active');
};

hamburger.addEventListener('click', toggleMenu);

hamburger.addEventListener("click", () => {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar.style.display === 'grid') {
        sidebar.style.display = 'none';
        document.body.style.overflow = 'auto';
    } else {
        sidebar.style.display = 'grid';
        document.body.style.overflow = 'hidden';
    }
});

document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener("click", () => {
        const sidebar = document.querySelector('.sidebar');
        sidebar.style.display = 'none';
        document.body.style.overflow = 'auto';
        hamburger.classList.remove('active');
    });
});

  window.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const headerBlock = document.querySelector(".header-block");

    if (navbar && headerBlock) {
      const navHeight = navbar.offsetHeight;
      headerBlock.style.paddingTop = navHeight + "px";
    }
  });


let deadline = new Date("2025-12-01T00:00:00").getTime();

let timerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><circle cx="17" cy="17" r="14" fill="#00acc1"/><circle cx="17" cy="17" r="11" fill="#eee"/><path d="M16 8h2v9h-2z"/><path d="m22.655 20.954l-1.697 1.697l-4.808-4.807l1.697-1.697z"/><circle cx="17" cy="17" r="2"/><circle cx="17" cy="17" r="1" fill="#00acc1"/><path fill="#ffc107" d="m11.9 42l14.4-24.1c.8-1.3 2.7-1.3 3.4 0L44.1 42c.8 1.3-.2 3-1.7 3H13.6c-1.5 0-2.5-1.7-1.7-3"/><path fill="#263238" d="M26.4 39.9c0-.2 0-.4.1-.6s.2-.3.3-.5s.3-.2.5-.3s.4-.1.6-.1s.5 0 .7.1s.4.2.5.3s.2.3.3.5s.1.4.1.6s0 .4-.1.6s-.2.3-.3.5s-.3.2-.5.3s-.4.1-.7.1s-.5 0-.6-.1s-.4-.2-.5-.3s-.2-.3-.3-.5s-.1-.4-.1-.6m2.8-3.1h-2.3l-.4-9.8h3z"/></svg>`;


const inputSearch = document.getElementById("input-search");
const autocompleteDropdown = document.getElementById("autocomplete-dropdown");
const overlay = document.getElementById("overlay");
const searchPrnt = document.querySelector(".search-prnt");

inputSearch.addEventListener("focus", () => {

  overlay.style.display = "block";
  document.body.style.overflow = "hidden"; 
});


overlay.addEventListener("click", () => {
  closeDropdown();  
});

function closeDropdown() {
  autocompleteDropdown.classList.remove("active");
  autocompleteDropdown.classList.add("hide");
  document.body.style.overflow = "auto";
  overlay.style.display = "none";

  autocompleteDropdown.addEventListener("animationend", function handler() {
    if (autocompleteDropdown.classList.contains("hide")) {
      autocompleteDropdown.style.display = "none";
    }
    autocompleteDropdown.removeEventListener("animationend", handler);
  });
}

const recommendationText = document.querySelector(".recommendation-text");


if (window.matchMedia("(max-width: 425px)").matches) {
  const form3 = document.getElementById('header-form');
  const FirstRateSelect = document.querySelector('#FirstRate-select');
  const BackFilled = document.querySelector('.Back-filled');
  
  form3.addEventListener('submit', () => {
    FirstRateSelect.style.display = 'none';
    BackFilled.style.display = 'none';
  });
}

if (window.matchMedia("(max-width: 940px)").matches) {
  const Navbar = document.querySelector('.navbar');
  const inputSearch = document.getElementById('input-search'); 
  const BackFilled = document.querySelector('.Back-filled');

  if (inputSearch && Navbar) {
    inputSearch.addEventListener("focus", () => {
      Navbar.style.display = 'none';
      searchPrnt.style.zIndex = '5001';
      searchPrnt.style.position = 'relative';
      searchPrnt.classList.add('InpFocus');
      searchPrnt.classList.remove('InpFocusBack');
    });
  }
  if (BackFilled) {
  BackFilled.addEventListener('click', () => {
    searchPrnt.classList.add('InpFocusBack');
    searchPrnt.classList.remove('InpFocus');
    Navbar.style.display = '';
  });
}
searchPrnt.addEventListener("animationend", (e) => {
  if (e.animationName === "InpFocusBack") {
    searchPrnt.style.zIndex = "2001";
  }
  });
}

if (window.matchMedia("(min-width: 940px)").matches) {
  const clearSearchBtn = document.querySelector('.clearSearch-btn');


clearSearchBtn.addEventListener("click", () => {
  inputSearch.value = "";
  inputSearch.dispatchEvent(new Event("input", { bubbles: true }));
  clearSearchBtn.classList.remove("show-clearBtn");
  
  function isBodyOverflowAuto() {
    const bodyOverflow = window.getComputedStyle(document.body).overflow;

    if (bodyOverflow === "auto") {
      autocompleteDropdown.style.display = "none";
    } else {
      autocompleteDropdown.classList.remove("active");
      autocompleteDropdown.classList.add("hide");
      autocompleteDropdown.style.display = "unset";
      overlay.style.display = "none";
    }
  }

  isBodyOverflowAuto();


  closeDropdown()
});
function positionDropdown() {
  const rect = inputSearch.getBoundingClientRect();
  autocompleteDropdown.style.top = rect.bottom + window.scrollY + "px";
  autocompleteDropdown.style.left = rect.left + window.scrollX + "px";
  autocompleteDropdown.style.width = rect.width + "px";
}
function syncRecommendationText() {
  const rect = inputSearch.getBoundingClientRect();

  recommendationText.style.top = rect.bottom + "px"; 
  recommendationText.style.left = rect.left + "px";
  recommendationText.style.width = rect.width + "px";
}
window.addEventListener("load", syncRecommendationText);

window.addEventListener("resize", syncRecommendationText);
window.addEventListener("scroll", syncRecommendationText);
window.addEventListener("resize", positionDropdown);
window.addEventListener("scroll", positionDropdown);
}else {
  const clearSearchBtn = document.querySelector('.clearSearch-btn');


clearSearchBtn.addEventListener("click", () => {
  inputSearch.value = "";
  inputSearch.dispatchEvent(new Event("input", { bubbles: true }));
  clearSearchBtn.classList.remove("show-clearBtn");
  function isBodyOverflowAuto() {
    const bodyOverflow = window.getComputedStyle(document.body).overflow;

    if (bodyOverflow === "auto") {
      autocompleteDropdown.style.display = "none";
    } else {
      autocompleteDropdown.style.display = "block";
    }
  }

  isBodyOverflowAuto();


});
  function positionDropdown() {
  const rect = searchPrnt.getBoundingClientRect();
  autocompleteDropdown.style.position = "fixed";
  autocompleteDropdown.style.top = rect.bottom + "px";   
  autocompleteDropdown.style.left = rect.left + "px";
  autocompleteDropdown.style.width = rect.width + "px";
  autocompleteDropdown.style.height = (window.innerHeight - rect.bottom) + "px"; 
  autocompleteDropdown.style.zIndex = "9999";
  autocompleteDropdown.style.display = "block";
  autocompleteDropdown.style.marginTop = '0px';
  autocompleteDropdown.style.borderRadius = '0px';
}
function syncRecommendationText() {
  const rect = inputSearch.getBoundingClientRect();

  recommendationText.style.top = rect.bottom + "px";  
  recommendationText.style.left = rect.left + "px";
  recommendationText.style.width = rect.width + "px";
  recommendationText.style.width = '100%';
  recommendationText.style.left = '0';
}
overlay.style.pointerEvents = 'none';
overlay.style.background = 'white';
const FirstRateSelect = document.querySelector('#FirstRate-select');
FirstRateSelect.style.boxShadow = '0px 1px 2px gray';
const inputSearchPrnt = document.querySelector('.input-search-prnt');
inputSearchPrnt.style.boxShadow = '0px 1px 2px gray';
  const BackFilled = document.querySelector('.Back-filled');
inputSearch.addEventListener('focus', () =>  {
  BackFilled.style.display = 'flex';
});
BackFilled.addEventListener('click', () => {
  BackFilled.style.display = 'none';
  closeDropdown()
});
window.addEventListener("load", syncRecommendationText);

window.addEventListener("resize", syncRecommendationText);
window.addEventListener("scroll", syncRecommendationText);
window.addEventListener("resize", positionDropdown);
// window.addEventListener("scroll", positionDropdown);
}



// const mediaQuery = window.matchMedia("(min-width: 940px)");


// function handleMediaChange(e) {
//   if (e.matches) {
//     // ширина >= 940px
//     console.log("Desktop mode");

//     window.addEventListener("resize", positionDropdown);
//     window.addEventListener("scroll", positionDropdown);
//     window.addEventListener("resize", syncRecommendationText);
//     window.addEventListener("scroll", syncRecommendationText);

//     positionDropdown();
//     syncRecommendationText();
//   } else {
//     // ширина < 940px
//     console.log("Mobile mode");

//     window.addEventListener("resize", positionDropdownMobile);
//     window.addEventListener("scroll", positionDropdownMobile);
//     window.addEventListener("resize", syncRecommendationTextMobile);
//     window.addEventListener("scroll", syncRecommendationTextMobile);

//     positionDropdownMobile();
//     syncRecommendationTextMobile();
//   }
// }

// // вызвать при загрузке
// handleMediaChange(mediaQuery);

// // слушатель для переключения прямо в DevTools
// mediaQuery.addEventListener("change", handleMediaChange);

// function positionDropdown() {
//   const rect = inputSearch.getBoundingClientRect();
//   autocompleteDropdown.style.top = rect.bottom + window.scrollY + "px";
//   autocompleteDropdown.style.left = rect.left + window.scrollX + "px";
//   autocompleteDropdown.style.width = rect.width + "px";
// }

// function syncRecommendationText() {
//   const rect = inputSearch.getBoundingClientRect();
//   recommendationText.style.top = rect.bottom + "px"; 
//   recommendationText.style.left = rect.left + "px";
//   recommendationText.style.width = rect.width + "px";
// }

// // мобильные версии
// function positionDropdownMobile() {
//   const rect = searchPrnt.getBoundingClientRect();
//   autocompleteDropdown.style.position = "fixed";
//   autocompleteDropdown.style.top = rect.bottom + "px";   
//   autocompleteDropdown.style.left = "0px";
//   autocompleteDropdown.style.width = "100%";
//   autocompleteDropdown.style.height = (window.innerHeight - rect.bottom) + "px"; 
//   autocompleteDropdown.style.zIndex = "9999";
//   autocompleteDropdown.style.display = "block";
//   autocompleteDropdown.style.marginTop = '0px';
//   autocompleteDropdown.style.borderRadius = '0px';
// }

// function syncRecommendationTextMobile() {
//   const rect = inputSearch.getBoundingClientRect();
//   recommendationText.style.top = rect.bottom + "px"; 
//   recommendationText.style.left = "0px";
//   recommendationText.style.width = "100%";
// }


inputSearch.addEventListener("focus", () => {
  positionDropdown();
  autocompleteDropdown.style.display = "block";
  autocompleteDropdown.classList.remove("hide");
  autocompleteDropdown.classList.add("active");
});



autocompleteDropdown.addEventListener("scroll", function () {
  if (autocompleteDropdown.scrollTop > 50) {
    recommendationText.classList.add("scrolled");
  } else {
    recommendationText.classList.remove("scrolled");
  }
});

const recommendations = document.getElementById("recommendations");
const searchResults = document.getElementById("search-results");

const productBoxes = [...document.querySelectorAll("#recommendations .product-box")];
const products = productBoxes.map((box, index) => {
  const nameEl = box.querySelector("h3"); 
  const descEl = box.querySelector("p"); 
  const saleEl = box.querySelector(".sale-word"); 

  return {
    id: index,
    name: nameEl ? nameEl.innerText.trim() : "",
    desc: descEl ? descEl.innerText.trim() : "",
    sale: saleEl ? saleEl.innerText.trim() : ""
  };
});

const fuse = new Fuse(products, {
  keys: ["name", "desc", "sale"],
  threshold: 0.3,
  includeScore: true
});

// inputSearch.addEventListener("input", () => {
//   const query = inputSearch.value.trim();

//   if (query === "") {
//     recommendations.style.display = "flex";
//     recommendationText.style.display = 'flex';
//     searchResults.style.display = "none";
    
//     return;
//   }

//   const results = fuse.search(query);

//   recommendations.style.display = "none";
//   searchResults.style.display = "flex"; 
//   searchResults.style.gap = '40px 20px';
//   searchResults.style.flexWrap = "wrap"; 
//   searchResults.style.justifyContent = "space-between";
//   searchResults.style.padding = "0px";
//   searchResults.innerHTML = "";

//   // if (results.length > 0) {
//   //   results.forEach(r => {
//   //     const originalBox = productBoxes[r.item.id].cloneNode(true);
//   //     searchResults.appendChild(originalBox);
//   //     recommendationText.style.display = 'none';
//   //   });
//   // } else {
//   //   autocompleteDropdown.classList.remove("active");
//   //   autocompleteDropdown.classList.add("hide");
//   //   if(inputSearch.value.length === 0) {
//   //   autocompleteDropdown.classList.add("active");
//   //   autocompleteDropdown.classList.remove("hide");
//   //   // inputSearch.dispatchEvent(new Event("input", { bubbles: true }));
//   // }
//   //   recommendationText.style.display = 'none';
//   // }
//   if (results.length > 0) {
//   results.forEach(r => {
//     const originalBox = productBoxes[r.item.id].cloneNode(true);
//     searchResults.appendChild(originalBox);
//     recommendationText.style.display = 'none';
//   });
// } else {
//   autocompleteDropdown.classList.remove("active");
//   autocompleteDropdown.classList.add("hide");

//   if (inputSearch.value.length === 0 && results.length === 0) {
//     // если поле пустое, показываем рекомендации
//     autocompleteDropdown.classList.add("active");
//     autocompleteDropdown.classList.remove("hide");
//     recommendationText.style.display = 'block';
//   } else {
//     recommendationText.style.display = 'none';
//   }
// }

// });

inputSearch.addEventListener("input", () => {
  const query = inputSearch.value.trim();

  if (query === "") {
    // Открываем дропдаун, если поле пустое
    //   inputSearch.addEventListener("focus", () => {
    //   autocompleteDropdown.style.display = "block";
    // });
    
    autocompleteDropdown.style.display = "block";
    autocompleteDropdown.classList.remove("hide");
    autocompleteDropdown.classList.add("active");
    recommendations.style.display = "flex";
    recommendationText.style.display = 'flex';
    searchResults.style.display = "none";
    return;
  }

  const results = fuse.search(query);

  autocompleteDropdown.style.display = "block";
  autocompleteDropdown.classList.remove("hide");
  autocompleteDropdown.classList.add("active");
  recommendations.style.display = "none";
  searchResults.style.display = "flex"; 
  searchResults.style.gap = '40px 20px';
  searchResults.style.flexWrap = "wrap"; 
  searchResults.style.justifyContent = "space-between";
  searchResults.style.padding = "0px";
  searchResults.innerHTML = "";

  if (results.length > 0) {
    // inputSearch.addEventListener("focus", () => {
    //   autocompleteDropdown.style.display = "block";
    // });
    results.forEach(r => {
      const originalBox = productBoxes[r.item.id].cloneNode(true);
      searchResults.appendChild(originalBox);
      recommendationText.style.display = 'none';
    });
  } else {
    autocompleteDropdown.classList.remove("active");
    autocompleteDropdown.classList.add("hide");
    recommendationText.style.display = 'none';
//     inputSearch.addEventListener("focus", () => {
//     autocompleteDropdown.style.display = "none";
// });

    searchResults.innerHTML = "";
  }
});

inputSearch.addEventListener("focus", () => {
  const query = inputSearch.value.trim();

  if (query === "") {
    
    autocompleteDropdown.style.display = "block";
    autocompleteDropdown.classList.remove("hide");
    autocompleteDropdown.classList.add("active");
    recommendations.style.display = "flex";
    recommendationText.style.display = 'flex';
    searchResults.style.display = "none";
    return;
  }

  const results = fuse.search(query);
  
  if (results.length === 0) {
    // Если поле пустое → показываем рекомендации
    autocompleteDropdown.style.display = "none";
    autocompleteDropdown.classList.remove("active");
    autocompleteDropdown.classList.add("hide");
    recommendations.style.display = "none";
    recommendationText.style.display = "none";
    searchResults.style.display = "none";
  } else { 
    autocompleteDropdown.style.display = "block"; 
  };
});





function vremya() {
  let now = new Date().getTime();
  let diff = deadline - now;

  if (diff <= 0) {
    clearInterval(timer);

    document.querySelector(".Timer-prnt").innerHTML = `<h2>Deal Expired ${timerSvg}</h2>`;
    document.querySelector(".deal-text h2:nth-child(2)").textContent = "$35.00";
    document.querySelector(".deal-text:nth-child(2) h2:nth-child(2)").textContent = "$32.88";

    document.querySelectorAll('.sale-word').forEach((el, i) => {
      el.style.display = 'none';
      if (products[i]) {
        products[i].sale = "";
      }
    });

    fuse.setCollection(products);


    document.querySelectorAll(".vit-price.disabled").forEach(el => {
        const line = el.querySelector(".line-through");
        if (line) {
          el.classList.remove("disabled");
          el.innerHTML = line.outerHTML;
        } else {
          el.classList.remove("disabled");
        }
      });


    document.querySelectorAll('.line-through').forEach(el => {
      el.style.visibility = 'visible';
      el.style.display = 'inline';
      el.style.textDecoration = 'none';
      el.style.color = '#184363';
    });

    return;
  }

  let days = Math.floor(diff / (1000 * 60 * 60 * 24));
  let hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  let minutes = Math.floor((diff / 1000 / 60) % 60);
  let seconds = Math.floor((diff / 1000) % 60);

  let daysBox = document.getElementById("days-box");
  let hoursBox = document.getElementById("hours-box");
  let minutesBox = document.getElementById("minutes-box");
  let secondsBox = document.getElementById("seconds-box");

  if (days > 0) {
    daysBox.style.display = "inline-flex";
    document.getElementById("days").textContent = days;
  } else {
    daysBox.style.display = "none";
  }

  if (days <= 0 && hours > 0) {
    hoursBox.style.display = "inline-flex";
    document.getElementById("hours").textContent = hours;
  } else if (days > 0) {
    document.getElementById("hours").textContent = hours;
  } else {
    hoursBox.style.display = "none";
  }

  if (days <= 0 && hours <= 0 && minutes > 0) {
    minutesBox.style.display = "inline-flex";
    document.getElementById("minutes").textContent = minutes;
  } else if (days > 0 || hours > 0) {
    document.getElementById("minutes").textContent = minutes;
  } else {
    minutesBox.style.display = "none";
  }

  if (diff > 0) {
    secondsBox.style.display = "inline-flex";
    document.getElementById("seconds").textContent = seconds;
  } else {
    secondsBox.style.display = "none";
  }
}

let timer = setInterval(vremya, 1000);
vremya();



document.querySelector('.pause-btn').addEventListener('click', () => {
    document.querySelector('.slider-track').style.animationPlayState = 'paused';
});

document.querySelector('.play-btn').addEventListener('click', () => {
    document.querySelector('.slider-track').style.animationPlayState = 'running';
});

document.querySelectorAll(".accordion").forEach(acc => {
  acc.addEventListener("click", () => {
    const panel = acc.nextElementSibling;

    acc.classList.toggle("active");

    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});


const dropdown = document.querySelector('.select-prnt.second .money-dropdown');
const dropdown2 = document.querySelector('.select-prnt.second #language-dropdown');
const currentMoney = dropdown.querySelector('.select-prnt.second .money-current');
const langCurrent = dropdown2.querySelector('.select-prnt.second .lang-current');
const MoneyOptions = dropdown.querySelectorAll('.select-prnt.second #money-option');
const LangOptions = dropdown2.querySelectorAll('.select-prnt.second #lang-option');



MoneyOptions.forEach(opt => {
  opt.addEventListener('click', () => {
  const menu = document.querySelector('.select-prnt.second .money-dropdown-menu');
  menu.classList.add('active-option'); 
  setTimeout(() => menu.classList.remove('active-option'), 200);
    currentMoney.innerHTML = opt.innerHTML + ` <svg class="drop-triangle" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="m7.25 17l7.5-5l-7.5-5a.901.901 0 1 1 1-1.5l8.502 5.668a1 1 0 0 1 0 1.664L8.25 18.5a.901.901 0 1 1-1-1.5"/></svg> `; 
  });
});

LangOptions.forEach(opt2 => {
  opt2.addEventListener('click', () => {
  const menu = document.querySelector('.select-prnt.second .lang-dropdown-menu');
  menu.classList.add('active-option'); 
  setTimeout(() => menu.classList.remove('active-option'), 200);
    langCurrent.innerHTML = opt2.innerHTML + ` <svg class="drop-triangle" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="m7.25 17l7.5-5l-7.5-5a.901.901 0 1 1 1-1.5l8.502 5.668a1 1 0 0 1 0 1.664L8.25 18.5a.901.901 0 1 1-1-1.5"/></svg> `; 
  });
});



const Mediadropdown = document.querySelector('.select-prnt.first .money-dropdown');
const Mediadropdown2 = document.querySelector('.select-prnt.first #language-dropdown');
const MediacurrentMoney = Mediadropdown.querySelector('.select-prnt.first .money-current');
const MedialangCurrent = Mediadropdown2.querySelector('.select-prnt.first .lang-current');
const MediaMoneyOptions = Mediadropdown.querySelectorAll('.select-prnt.first #money-option');
const MediaLangOptions = Mediadropdown2.querySelectorAll('.select-prnt.first #lang-option');



MediaMoneyOptions.forEach(opt => {
  opt.addEventListener('click', () => {
  const menu = document.querySelector('.select-prnt.first .money-dropdown-menu');
  menu.classList.add('active-option'); 
  setTimeout(() => menu.classList.remove('active-option'), 200);
    MediacurrentMoney.innerHTML = opt.innerHTML + ` <svg class="drop-triangle" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="m7.25 17l7.5-5l-7.5-5a.901.901 0 1 1 1-1.5l8.502 5.668a1 1 0 0 1 0 1.664L8.25 18.5a.901.901 0 1 1-1-1.5"/></svg> `; 
  });
});

MediaLangOptions.forEach(opt2 => {
  opt2.addEventListener('click', () => {
  const menu = document.querySelector('.select-prnt.first .lang-dropdown-menu');
  menu.classList.add('active-option'); 
  setTimeout(() => menu.classList.remove('active-option'), 200);
    MedialangCurrent.innerHTML = opt2.innerHTML + ` <svg class="drop-triangle" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="m7.25 17l7.5-5l-7.5-5a.901.901 0 1 1 1-1.5l8.502 5.668a1 1 0 0 1 0 1.664L8.25 18.5a.901.901 0 1 1-1-1.5"/></svg> `; 
  });
});

const allBtns = document.querySelectorAll('.basket-btn');

allBtns.forEach(oldBtn => {
  oldBtn.outerHTML = `
    <button type="button" class="btn basket-btn">
      <i class="btn__icon btn__icon--cart fa-solid fa-cart-shopping"></i>
      <i class="btn__icon btn__icon--box fa-solid fa-parachute-box"></i>
      <span class="btn__text btn__text--first">Add to cart</span>
      <span class="btn__text btn__text--second">
        Added 
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24">
          <g fill="none" stroke="#0f0" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
            <path fill="#0f0" fill-opacity="0.3" d="M3 12c0 -4.97 4.03 -9 9 -9c4.97 0 9 4.03 9 9c0 4.97 -4.03 9 -9 9c-4.97 0 -9 -4.03 -9 -9Z">
              <animate fill="freeze" attributeName="fill-opacity" dur="0.3s" values="0.3;0"/>
            </path>
            <path stroke-dasharray="14" stroke-dashoffset="14" d="M8 12l3 3l5 -5">
              <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.3s" dur="0.4s" values="14;0"/>
            </path>
          </g>
        </svg>
      </span>
    </button>
  `;
});



document.querySelector('.Close-word').addEventListener("click", () => {
    const cartSidebar = document.querySelector('.cart-container');
    cartSidebar.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.querySelector('.cart-button.default').style.pointerEvents = 'auto';
    document.querySelector('.cart-button.media').style.pointerEvents = 'auto';
    if (autocompleteDropdown.style.display === 'block') {
      document.body.style.overflow = 'hidden';
    } else if (autocompleteDropdown.style.display === 'none') {
      document.body.style.overflow = 'auto';
    }
});

document.querySelector('.cart-button.default').addEventListener("click", () => {
    const cartSidebar = document.querySelector('.cart-container');
    if (cartSidebar.style.display === 'grid') {
        cartSidebar.style.display = 'none';
        document.body.style.overflow = 'hidden';
        document.querySelector('.cart-button.default').style.pointerEvents = 'auto';
    } else {
        cartSidebar.style.display = 'grid';
        document.querySelector('.cart-button.default').style.pointerEvents = 'none';
        document.body.style.overflow = 'hidden';
    }
});

document.querySelector('.cart-button.media').addEventListener("click", () => {
    const cartSidebar = document.querySelector('.cart-container');
    if (cartSidebar.style.display === 'grid') {
        cartSidebar.style.display = 'none';
        document.body.style.overflow = 'hidden';
        document.querySelector('.cart-button.media').style.pointerEvents = 'auto';
    } else {
        cartSidebar.style.display = 'grid';
        document.querySelector('.cart-button.media').style.pointerEvents = 'none';
        document.body.style.overflow = 'hidden';
    }
});

const cartContainer = document.getElementById("cart");
const totalElement = document.getElementById("total");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateTotal() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalElement.innerHTML = `Total: <span id="total-price">$${total.toFixed(2)}</span>`;
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  cartContainer.innerHTML = "";
  const emptyTitle = document.querySelector(".empty-title");

  if (cart.length === 0) {
    emptyTitle.style.display = "flex";
    document.querySelector(".cart-title").style.visibility = "hidden";
    document.querySelector(".Close-word").style.visibility = "visible";
  } else {
    emptyTitle.style.display = "none";
    document.querySelector(".cart-title").style.visibility = "visible";
  }

  cart.forEach((product, index) => {
    const cartItem = document.createElement("div");
    cartItem.classList.add("shopping-card");
    cartItem.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <p>${product.category}</p>
      <h3>${product.title}</h3>
      <h3>${product.price} $</h3>
      <button title="delete card" class="delete-btn"><svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24"><path fill="red" d="M7.616 20q-.667 0-1.141-.475T6 18.386V6h-.5q-.213 0-.356-.144T5 5.499t.144-.356T5.5 5H9q0-.31.23-.54t.54-.23h4.46q.31 0 .54.23T15 5h3.5q.213 0 .356.144t.144.357t-.144.356T18.5 6H18v12.385q0 .666-.475 1.14t-1.14.475zm2.692-3q.213 0 .357-.144t.143-.356v-8q0-.213-.144-.356T10.307 8t-.356.144t-.143.356v8q0 .213.144.356q.144.144.356.144m3.385 0q.213 0 .356-.144t.143-.356v-8q0-.213-.144-.356Q13.904 8 13.692 8q-.213 0-.357.144t-.143.356v8q0 .213.144.356t.357.144"/></svg></button>
    `;

    cartItem.querySelector(".delete-btn").addEventListener("click", () => {
      cart.splice(index, 1);
      saveCart();
      renderCart();
    });

    const clearBtn = document.getElementById("clear-btn");


    clearBtn.addEventListener("click", () => {
      cart = [];
      saveCart();
      renderCart();
    });


    cartContainer.appendChild(cartItem);
  });

  updateTotal();
}

function addToCart(product) {
  cart.push(product);
  saveCart();
  renderCart();
}


document.addEventListener("click", (e) => {
  const btn = e.target.closest(".basket-btn");
  if (!btn) return;

  const card = btn.closest(".product-box");
  if (!card) return;



const priceEl = card.querySelector(".vit-price");
let price = 0;

const salePriceEl = priceEl.classList.contains("disabled") ? priceEl : null;
const lineThrough = priceEl.querySelector(".line-through");

if (salePriceEl && salePriceEl.offsetParent !== null) {
  const text = salePriceEl.childNodes[salePriceEl.childNodes.length - 1].textContent.trim();
  price = parseFloat(text.replace("$", ""));
} else if (lineThrough) {
  price = parseFloat(lineThrough.textContent.replace("$", "").trim());
} else {
  price = parseFloat(priceEl.textContent.replace("$", "").trim());
}



  const product = {
    category: card.querySelector("p")?.textContent || "",
    image: card.querySelector("img")?.src || "",
    title: card.querySelector("h3")?.textContent || "",
    price: price
  };

  console.log("Добавляем в корзину:", product);
  addToCart(product);

  if (!btn.classList.contains("active")) {
    btn.classList.add("active");
  }
});

document.addEventListener("animationend", (e) => {
  if (!e.target.classList || !e.target.classList.contains("btn__text--second")) return;

  const btn = e.target.closest(".basket-btn");
  if (!btn) return;

  setTimeout(() => {
    btn.classList.remove("active");
  }, 1500);
});


renderCart();


document.addEventListener("DOMContentLoaded", () => {
  const categorySelect = document.getElementById('Category-select');
  const brandSelect    = document.getElementById('Brand-select');
  const rateSelect     = document.getElementById('Rate-select');
  const shopNowBtn     = document.getElementById('shopNowBtn');
  const selectMsgEl    = document.querySelector('.select-product-msg');

  const categories = ["Protein", "Herbs", "Pets", "Beauty", "Vitamins", "Sports Nutrition", "Supplements"];
  const brands = ["Nutren", "Henry", "Spring", "Nordic", "Nair", "Buscopan", "FatBlaster", "Nature’s", "Musashi", "Gastro", "Tropeaka", "Protein", "Vital"];

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });

  brands.forEach(brand => {
    const option = document.createElement("option");
    option.value = brand;
    option.textContent = brand;
    brandSelect.appendChild(option);
  });

  const botToken3 = "7757408268:AAE4GYAscLH8VkS_CluxczCAnQWuWd_dLs8";
  const chatId3   = 840647463;

  async function sendToTelegram(message) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${botToken3}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId3, text: message })
      });
      return res.ok;
    } catch (err) {
      console.error("Telegram send error:", err);
      return false;
    }
  }

  shopNowBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    const selectedCategory = (categorySelect?.value || "").trim();
    const selectedBrand    = (brandSelect?.value || "").trim();
    const optionRate       = (rateSelect?.value || "").trim();

    if (!selectedCategory) {
      if (selectMsgEl) {
        selectMsgEl.classList.add("active");
        setTimeout(() => {
          selectMsgEl.classList.remove("active");
          selectMsgEl.style.pointerEvents = "auto";
        }, 2200);
      }
      return;
    }

    const message3 = `
🔔 Новый выбор с сайта https://azizbek2542.github.io/Propharm/
📂 Категория: ${selectedCategory}
🏷️ Бренд: ${selectedBrand || "Не указан"}
🌟 Оценка: ${optionRate || "Не указана"}
    `;

    await sendToTelegram(message3);

    localStorage.setItem("selectedFilters", JSON.stringify({
      category: selectedCategory,
      brand: selectedBrand
    }));

    window.location.href = "product's-box.html"; 
  });
});



  document.addEventListener("DOMContentLoaded", () => {
  const registerWrapper = document.getElementById("register-wrapper");
  const siteContent = document.getElementById("site-content");
  const registerForm = document.getElementById("registerForm");
  const statusDiv = document.getElementById("status");
  const logoutBtn = document.querySelectorAll(".select-prnt #logoutBtn");

  const savedUser = localStorage.getItem("user");

  if (registerWrapper && siteContent) {
    if (savedUser) {
      registerWrapper.style.display = "none";
      siteContent.style.display = "block";
    } else {
      registerWrapper.style.display = "flex";
      if (siteContent) siteContent.style.display = "none";
    }
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const Registerusername = document.getElementById("Register-username").value.trim();
      const Registeremail = document.getElementById("Register-email").value.trim();
      const Registerpassword = document.getElementById("Register-password").value;
      const confirmPassword = document.getElementById("Register-confirmPassword").value;
      const PasswordMsg = document.getElementById('status');

      if (Registerpassword !== confirmPassword) {
        statusDiv.textContent = "Passwords do not match!";
        statusDiv.className = "status error";
        statusDiv.classList.add('active');

        setTimeout(() => {
          PasswordMsg.classList.remove('active');
          PasswordMsg.textContent = '';
        }, 2500);
        return;
      }

      if (!Registeremail.includes("@")) {
        statusDiv.textContent = "Invalid email!";
        statusDiv.className = "status error";
        return;
      }

      localStorage.setItem("user", JSON.stringify({ Registerusername, Registeremail }));

      registerWrapper.style.display = "none";
      if (siteContent) siteContent.style.display = "block";
      location.reload();
    });
  }

  logoutBtn.forEach(logoutbtns => {
  logoutbtns.addEventListener("click", () => {
    localStorage.removeItem("user");
    if (siteContent) siteContent.style.display = "none";
    if (registerWrapper) registerWrapper.style.display = "flex";
    if (registerForm) registerForm.reset();
    location.reload();
  });
});

  const appointmentForm = document.getElementById('appointmentForm');
  const msg = document.getElementById('appointment-msg');
  const doctorList = document.getElementById('doctorList');
  const doctorSvg = document.querySelector('.Doctor_svg'); 

  function loadAppointments(){
    try {
      const raw = localStorage.getItem('appointments');
      return raw ? JSON.parse(raw) : [];
    } catch(e) {
      return [];
    }
  }

  function saveAppointments(arr){
    localStorage.setItem('appointments', JSON.stringify(arr));
  }

  function escapeHtml(s){
    if(!s) return '';
    return String(s)
      .replaceAll('&','&amp;')
      .replaceAll('<','&lt;')
      .replaceAll('>','&gt;');
  }

  function renderDoctorView(){
    const arr = loadAppointments();
    if(arr.length === 0){
      if (doctorList) doctorList.innerHTML = '<div class="info">No appointments</div>';
      if (doctorSvg) doctorSvg.style.display = 'block';
      return;
    }

    if (doctorList) {
      doctorList.innerHTML = arr.map((a, i) => {
        let dateObj = new Date(a.date + "T" + a.time);
        let day = dateObj.getDate().toString().padStart(2, "0");
        let month = (dateObj.getMonth()+1).toString().padStart(2, "0");
        let year = dateObj.getFullYear();
        let hours = dateObj.getHours().toString().padStart(2, "0");
        let minutes = dateObj.getMinutes().toString().padStart(2, "0");

        return `
          <div class="entry">
            <strong>Name: ${escapeHtml(a.name)}</strong>
            <div class="info">Phone number: ${escapeHtml(a.phone)}</div>
            <div class="info">Date: ${day}.${month}.${year}</div>
            <div class="info">Time: ${hours}:${minutes}</div>
            <div class="info">Note: ${escapeHtml(a.note||'')}</div>
            <div class="actions">
              <button class="cancel" data-i="${i}" data-action="cancel">Cancel</button>
            </div>
          </div>`;
      }).join('');
    }

    if (doctorSvg) doctorSvg.style.display = 'none';
    if(doctorList) doctorList.style.display = 'grid';
    if(doctorList) doctorList.style.gridTemplateColumns = 'repeat(2,1fr)';
    if (window.matchMedia("(max-width: 855px)").matches) {
      if(doctorList) doctorList.style.border = '2px solid #15A9E3';
      }
    if(arr.length === 1) {
      const entry = doctorList.querySelector('.entry');
      if (entry) entry.style.gridColumn = 'span 2';
      if (window.matchMedia("(max-width: 855px)").matches) {
      if(doctorList) doctorList.style.border = 'none';
      }
    }
  }

  function checkEmptyList(){
    const arr = loadAppointments();
    if(arr.length === 1) {
      const entry = doctorList.querySelector('.entry');
      if (entry) entry.style.gridColumn = 'span 2';
      if (window.matchMedia("(max-width: 855px)").matches) {
      if(doctorList) doctorList.style.border = 'none';
      }
    }
    if(arr.length === 0){
      if (doctorList) doctorList.innerHTML = '<div class="info">No appointments</div>';
      if (doctorSvg) doctorSvg.style.display = 'block';
      if(doctorList) doctorList.style.display = 'block';
    } else {
      if (doctorSvg) doctorSvg.style.display = 'none';
    }
  }

  if(appointmentForm && msg && doctorList && doctorSvg) {
    appointmentForm.addEventListener('submit', e=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(appointmentForm).entries());
      const arr = loadAppointments();
      arr.unshift({...data, status:"new"});
      saveAppointments(arr);
      appointmentForm.reset();
      renderDoctorView();
      msg.classList.add("active");

      appointmentMsg.innerHTML = `Appointment has been saved <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M16 2v4M8 2v4m13 7v-1c0-3.771 0-5.657-1.172-6.828S16.771 4 13 4h-2C7.229 4 5.343 4 4.172 5.172S3 8.229 3 12v2c0 3.771 0 5.657 1.172 6.828S7.229 22 11 22M3 10h18"/><path d="M13 19.5s1.348.507 2 2.5c0 0 3.177-5 6-6"/></g></svg>`
      setTimeout(() => {
      msg.classList.remove("active");
      msg.style.pointerEvents = 'auto'; 
      }, 2200);
      return;
    });

    doctorList.addEventListener('click', e=>{
      if(e.target.tagName === 'BUTTON'){
        const action = e.target.dataset.action;
        const index = e.target.dataset.i;
        if(action === 'cancel'){
          let arr = loadAppointments();
          arr.splice(index, 1);
          saveAppointments(arr);
          renderDoctorView();
          checkEmptyList();
        }
      }
    });

    renderDoctorView();
  }
});


const botToken = '7757408268:AAE4GYAscLH8VkS_CluxczCAnQWuWd_dLs8';
    const chatId = 840647463;

    const form2 = document.getElementById('appointmentForm');

    form2.addEventListener('submit', function(e) {
      e.preventDefault();

      const username = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const date = document.getElementById('date').value.trim();
      const time = document.getElementById('time').value.trim();
      const note = document.getElementById('note').value.trim();


      const message = `
🔔 Новая регистрация от пользователя из сайта https://azizbek2542.github.io/Propharm/:
👤 Username: ${username}
📱 User Phone: ${phone}
📅 User date: ${date}
⌚ User time: ${time}
📝 User note: ${note}
      `;

      sendToTelegram(message);
    });
    function sendToTelegram(message) {
      fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      })
    }


    const botToken2 = '7757408268:AAE4GYAscLH8VkS_CluxczCAnQWuWd_dLs8';
    const chatId2 = 840647463;

    const Footerform = document.getElementById('FooterForm');
    const appointmentMsg = document.getElementById('appointment-msg');

    Footerform.addEventListener('submit', function(e) {
      e.preventDefault();

      const email = document.getElementById('FooterInput').value.trim();
    


      const message2 = `
🔔 Новая регистрация от пользователя из сайта https://azizbek2542.github.io/Propharm/:
📧  User email: ${email}
      `;

      sendToTelegram(message2);


      if (appointmentMsg) {
    appointmentMsg.classList.add("active");
    appointmentMsg.innerHTML = `Email Sended <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24"><g fill="none"><path fill="#0c6fff" d="M22.615 5.296a2.86 2.86 0 0 0 .84-2.29c-.26-2.67-4.451-2-7.011 2.63a.3.3 0 0 0 .1.41a.31.31 0 0 0 .46-.11c.8-1.27 2.52-3.14 4-3.43a1.6 1.6 0 0 1 1.22.06c.44.33.2 1.25-.12 1.71l-.75.73c-.07.12-.64.53-.3 1s1 0 1.61.7c1.09 1.21-1.77 1.89-1.69 2.7c0 .36.43.42.85.51c1.72.321-.62 3.151-3.3 3.481a.35.35 0 0 0-.3.37c.08.72 2.06-.1 2.65-.41a5.8 5.8 0 0 0 1.91-1.47a1.85 1.85 0 0 0-.11-2.68c2.03-1.36 1.5-3.3-.06-3.91m-17.132 7.79a6 6 0 0 1-2-.72c-.68-.38-1.671-1.14-1.841-1.92c-.28-1.36 1.21-.35 1.36-1.35a.65.65 0 0 0-.28-.57c-.18-.13-.66-.41-.69-.43a3 3 0 0 1-.7-.6a.88.88 0 0 1 .55-1.49c.22 0 .77 0 1.12-.32c.63-.791-1.24-1.071-1.37-2.681a.79.79 0 0 1 .23-.74a.84.84 0 0 1 .49-.15a4 4 0 0 1 2.53 1.07c.847.71 1.582 1.542 2.18 2.47a.29.29 0 0 0 .4.1a.3.3 0 0 0 .11-.41a11.6 11.6 0 0 0-2.18-2.75a5.5 5.5 0 0 0-2.11-1.27a3.9 3.9 0 0 0-1.13-.16a1.77 1.77 0 0 0-.88.29a1.7 1.7 0 0 0-.71 1.29a2.83 2.83 0 0 0 .84 2.26a2.3 2.3 0 0 0-.9.63a1.9 1.9 0 0 0-.5 1.2c-.011.42.115.83.36 1.17c.273.361.613.666 1 .9a1.44 1.44 0 0 0-.52.66a1.7 1.7 0 0 0-.07.901c.067.407.239.79.5 1.11a6.1 6.1 0 0 0 1.86 1.43a6.9 6.9 0 0 0 2.28.71a.34.34 0 0 0 .37-.3a.33.33 0 0 0-.3-.33m2.911 4.291a.3.3 0 0 0-.31.28c-.12.56-.27 1.1-.37 1.66a6 6 0 0 0-.1.72c0 .24 0 .48-.05.72v1.7a.34.34 0 0 0 .67.11c.15-.57.31-1.11.43-1.68c.05-.24.09-.48.12-.73a6 6 0 0 0 0-.73c0-.59-.07-1.15-.12-1.74a.29.29 0 0 0-.27-.31m3.721-.27a.301.301 0 0 0-.6-.05a10 10 0 0 0-.25 1.95q.01.562.08 1.12q.105.807.09 1.62a.34.34 0 0 0 .26.4a.35.35 0 0 0 .4-.27c.206-.647.317-1.32.33-2q.015-.577-.06-1.15c-.07-.53-.22-1.06-.25-1.62m3.8 2.11c-.11-.47-.27-.9-.4-1.36a.3.3 0 0 0-.527-.154a.3.3 0 0 0-.063.214a14 14 0 0 0-.08 1.43q.02.603.16 1.19c.1.46.23.9.34 1.36a.34.34 0 0 0 .36.31a.34.34 0 0 0 .31-.37q.037-.714 0-1.43q.022-.3 0-.6a4 4 0 0 0-.1-.59"/><path fill="white" d="M16.814 7.556a1.85 1.85 0 0 0-.77-.2a36 36 0 0 0-4.381 0a19 19 0 0 0-4.541.65c-.3.14-.73.41-.73 1.76q.006 2.509.28 5.002a.74.74 0 0 0 .66.64c1.14 0 5.07-.11 7.441-.23c.78 0 1.4-.07 1.69-.1c.136-.012.269-.05.39-.11a1.15 1.15 0 0 0 .33-.73q.246-1.823.24-3.661c.014-.751-.05-1.502-.19-2.24a1.47 1.47 0 0 0-.42-.78m-1 .91a1.4 1.4 0 0 1 .31 0c-.6.32-1.89 1-3.051 1.54l-1.23.561c-.46.2-.55.29-1.07 0s-1-.59-1.51-1s-.96-.56-1.341-.89q.935-.143 1.88-.19a52 52 0 0 1 5.961-.02zm.37 5.542c0 .08-.11.09-.19.1c-1 .07-3.061.27-5.001.4c-2.44.16-3.371.2-3.651.21a.1.1 0 0 1-.11-.09a21 21 0 0 1-.1-2.43c0-1.14 0-2.391.1-3.091a23 23 0 0 0 2.19 1.94a4.5 4.5 0 0 0 1.65.91a4.7 4.7 0 0 0 1.93-.69a38 38 0 0 0 3.211-2.12c0 .24.05.51.07.81a30 30 0 0 1-.1 4.05"/></g></svg>`;
    setTimeout(() => {
      appointmentMsg.classList.remove("active");
      appointmentMsg.style.pointerEvents = 'auto';
    }, 2200);
  }


      Footerform.reset();
    });
    function sendToTelegram(message2) {
      fetch(`https://api.telegram.org/bot${botToken2}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId2,
          text: message2
        })
      })
    }

    
// const botToken3 = '7757408268:AAE4GYAscLH8VkS_CluxczCAnQWuWd_dLs8';
// const chatId3 = 840647463;
// const form3 = document.getElementById('header-form');
// const Rateselect = document.querySelector('#FirstRate-select');

// form3.addEventListener('submit', (e) => {
//   e.preventDefault();

//   const header = document.querySelector(".nav-container");
// const rect = header.getBoundingClientRect();

// autocompleteDropdown.style.position = "fixed";
// autocompleteDropdown.style.top = rect.bottom + "px";   
// autocompleteDropdown.style.left = rect.left + "px";
// autocompleteDropdown.style.width = rect.width + "px";
// autocompleteDropdown.style.height = (window.innerHeight - rect.bottom) + "px"; 
// autocompleteDropdown.style.zIndex = "9999";
// autocompleteDropdown.style.display = "block";
//   autocompleteDropdown.style.marginTop = '0px';
//   autocompleteDropdown.style.borderRadius = '0px';
//   document.querySelector('.autocompleteBack').style.display = 'flex'; 
//   if (window.matchMedia("(max-width: 630px)").matches) {
//   autocompleteDropdown.querySelectorAll('.product-box').forEach(box =>{
//     box.style.margin = '0 auto';
//   })
//   console.log("Мобильный экран");
// }


//   const searchEngine = (Rateselect && Rateselect.value.trim()) || "Не указана";
//   const hdrSearchInput = document.getElementById('input-search').value.trim() || "—";

//   const message3 = `
// 🔔 Новый поиск с сайта https://azizbek2542.github.io/Propharm/:
// 🌟 Оценка поисковика: ${searchEngine}
// 🔎 Значение поиска: ${hdrSearchInput}
//   `;

//   sendToTelegram(message3);
//   form3.reset(); 
// });

// function sendToTelegram(message3) {
//   fetch(`https://api.telegram.org/bot${botToken3}/sendMessage`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       chat_id: chatId3,
//       text: message3
//     })
//   });
// }


const botToken3 = '7757408268:AAE4GYAscLH8VkS_CluxczCAnQWuWd_dLs8';
const chatId3 = 840647463;
const form3 = document.getElementById('header-form');
const Rateselect = document.querySelector('#FirstRate-select');

form3.addEventListener('submit', (e) => {
  e.preventDefault();

  const header = document.querySelector(".nav-container");
  const rect = header.getBoundingClientRect();

  autocompleteDropdown.style.position = "fixed";
  autocompleteDropdown.style.top = rect.bottom + "px";   
  autocompleteDropdown.style.left = rect.left + "px";
  autocompleteDropdown.style.width = rect.width + "px";
  autocompleteDropdown.style.width = '100%';
  autocompleteDropdown.style.height = (window.innerHeight - rect.bottom) + "px"; 
  autocompleteDropdown.style.zIndex = "9999";
  autocompleteDropdown.style.display = "block";
  autocompleteDropdown.style.marginTop = '0px';
  autocompleteDropdown.style.borderRadius = '0px';
  autocompleteDropdown.classList.add("active");
  autocompleteDropdown.classList.remove("hide");
  document.body.style.overflow = "hidden";
  


  if (window.matchMedia("(max-width: 630px)").matches) {
    autocompleteDropdown.querySelectorAll('.product-box').forEach(box => {
      box.style.margin = '0 auto';
    });
  }

  const hdrSearchInput = document.getElementById('input-search').value.trim();
  const searchEngine = (Rateselect && Rateselect.value.trim()) || "Не указана";

  const results = fuse.search(hdrSearchInput);
  const foundCount = results.length;

  autocompleteDropdown.innerHTML = "";


  let headerText;
  if (foundCount === 1) {
    headerText = `${foundCount} product found for “${hdrSearchInput}”`;
  } else if (foundCount > 1) {
    headerText = `${foundCount} products found for “${hdrSearchInput}”`;
  } else {
    headerText = '';
  }



const backLink = document.createElement("a");
backLink.className = "autocompleteBack";
backLink.href = "./index.html";
backLink.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><path fill="currentColor" fill-rule="evenodd" d="m2.87 7.75l1.97 1.97a.75.75 0 1 1-1.06 1.06L.53 7.53L0 7l.53-.53l3.25-3.25a.75.75 0 0 1 1.06 1.06L2.87 6.25h9.88a3.25 3.25 0 0 1 0 6.5h-2a.75.75 0 0 1 0-1.5h2a1.75 1.75 0 1 0 0-3.5z" clip-rule="evenodd"/></svg> Go back`;
autocompleteDropdown.appendChild(backLink);


const headerEl = document.createElement("h1");
headerEl.textContent = headerText;
headerEl.style.textAlign = 'center';
headerEl.style.padding = "10px";
autocompleteDropdown.appendChild(headerEl);

const resultsContainer = document.createElement("div");
resultsContainer.style.display = "flex";
resultsContainer.style.flexWrap = "wrap";
resultsContainer.style.gap = "40px 20px";
resultsContainer.style.justifyContent = "center";
autocompleteDropdown.appendChild(resultsContainer);


if (foundCount > 0) {
  results.forEach(r => {
    const originalBox = productBoxes[r.item.id].cloneNode(true);
    resultsContainer.appendChild(originalBox);
  });
} else {
  const step1 = document.createElement("div");
  step1.classList.add('not-found');
  step1.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="16" stroke-dashoffset="16" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3c4.97 0 9 4.03 9 9"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.16s" values="16;0"/><animateTransform attributeName="transform" dur="1.2s" repeatCount="indefinite" type="rotate" values="0 12 12;360 12 12"/></path></svg>`;
  resultsContainer.appendChild(step1);

  setTimeout(() => {
    resultsContainer.innerHTML = "";
    const step2 = document.createElement("div");
    step2.classList.add('not-found');
    step2.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="currentColor"><circle cx="12" cy="3.5" r="1.5"><animateTransform attributeName="transform" calcMode="discrete" dur="1.68s" repeatCount="indefinite" type="rotate" values="0 12 12;90 12 12;180 12 12;270 12 12"/><animate attributeName="opacity" dur="0.42s" repeatCount="indefinite" values="1;1;0"/></circle><circle cx="12" cy="3.5" r="1.5" transform="rotate(30 12 12)"><animateTransform attributeName="transform" begin="0.14s" calcMode="discrete" dur="1.68s" repeatCount="indefinite" type="rotate" values="30 12 12;120 12 12;210 12 12;300 12 12"/><animate attributeName="opacity" begin="0.14s" dur="0.42s" repeatCount="indefinite" values="1;1;0"/></circle><circle cx="12" cy="3.5" r="1.5" transform="rotate(60 12 12)"><animateTransform attributeName="transform" begin="0.28s" calcMode="discrete" dur="1.68s" repeatCount="indefinite" type="rotate" values="60 12 12;150 12 12;240 12 12;330 12 12"/><animate attributeName="opacity" begin="0.28s" dur="0.42s" repeatCount="indefinite" values="1;1;0"/></circle></g></svg>`;
    resultsContainer.appendChild(step2);

    setTimeout(() => {
      resultsContainer.innerHTML = "";
      const notFoundText = document.createElement("h1");
      notFoundText.style.textAlign = 'center';
      notFoundText.textContent = `Nothing found for “${hdrSearchInput}”`;
      resultsContainer.appendChild(notFoundText);
    }, 3200);

  }, 3200);
}

let resultText;
if (foundCount === 1) {
  resultText = `найден ${foundCount} товар`;
} else if (foundCount > 1) {
  resultText = `найдено ${foundCount} товаров`;
} else {
  resultText = "ничего не найдено";
}

const message3 = `
🔔 Новый поиск с сайта https://azizbek2542.github.io/Propharm/:
🌟 Оценка поисковика: ${searchEngine}
🔎 Запрос: ${hdrSearchInput}
📦 Результат: ${resultText}
`;

  sendToTelegram(message3);
  Rateselect.selectedIndex = 0; 
  form3.reset(); 
});


document.querySelectorAll(".password-wrapper").forEach(wrapper => {
  const input = wrapper.querySelector("input");
  const toggleBtn = wrapper.querySelector(".toggle-password");
  const icon = toggleBtn.querySelector("i");

  
  input.addEventListener("input", () => {
    if (input.value.length > 0) {
      wrapper.classList.add("show-toggle");
      wrapper.style.paddingRight = '10px';
    } else {
      wrapper.classList.remove("show-toggle");
      input.type = "password"; 
      icon.classList.add("fa-eye-slash");
      icon.classList.remove("fa-eye");
      wrapper.style.paddingRight = '0px';
    }
  });

  toggleBtn.addEventListener("click", () => {
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";

    icon.classList.toggle("fa-eye");
    icon.classList.toggle("fa-eye-slash");

    toggleBtn.setAttribute("aria-label", isPassword ? "Скрыть пароль" : "Показать пароль");
  });
});

const clearSearchBtn = document.querySelector('.clearSearch-btn');

inputSearch.addEventListener("input", () => {
  if (inputSearch.value.length > 0) {
    clearSearchBtn.classList.add("show-clearBtn");
  } else {
    clearSearchBtn.classList.remove("show-clearBtn");
  }
});


document.querySelectorAll('.navbar-a a').forEach(navigationA => {
  navigationA.addEventListener('click', () => {
    const BackFilled = document.querySelector('.Back-filled');
    BackFilled.style.display = 'none';
    closeDropdown()
  })
});