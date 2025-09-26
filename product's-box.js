document.addEventListener("DOMContentLoaded", () => {
  const products = document.querySelectorAll(".product-box");
  const savedFilters = JSON.parse(localStorage.getItem("selectedFilters")) || {};
  const infoBox = document.getElementById("results-info");

  const selectedCategory = savedFilters.category || "";
  const selectedBrand = savedFilters.brand || "";

  let foundCount = 0;

  products.forEach(product => {
    const category = product.querySelector("p").textContent.trim();
    const brand = product.querySelector("h3").textContent.trim().split(" ")[0];

    let show = true;
    if (selectedCategory && category !== selectedCategory) show = false;
    if (selectedBrand && brand !== selectedBrand) show = false;

    if (show) {
      product.style.display = "";
      foundCount++;
    } else {
      product.style.display = "none";
    }
  });

  let productWord = foundCount === 1 ? "product" : "products";

if (foundCount === 0) {
    const NotFound = document.querySelector('.Not-found-svg');
    NotFound.style.display = 'flex';
  if (selectedCategory && selectedBrand) {
    infoBox.textContent = `No products found in category "${selectedCategory}" and brand "${selectedBrand}"`;
  } else if (selectedCategory) {
    infoBox.textContent = `No products found in category "${selectedCategory}"`;
  } else if (selectedBrand) {
    infoBox.textContent = `No products found in brand "${selectedBrand}"`;
  } else {
    infoBox.textContent = "No products found";
  }
} else {
  if (selectedCategory && selectedBrand) {
    infoBox.textContent = `${foundCount} ${productWord} found in category "${selectedCategory}" and brand "${selectedBrand}"`;
  } else if (selectedCategory) {
    infoBox.textContent = `${foundCount} ${productWord} found in category "${selectedCategory}"`;
  } else if (selectedBrand) {
    infoBox.textContent = `${foundCount} ${productWord} found in brand "${selectedBrand}"`;
  } else {
    infoBox.textContent = `Showing all ${foundCount} ${productWord}`;
  }
}



  const goHomeBtn = document.getElementById("goHome");
  goHomeBtn.addEventListener("click", () => {
    window.location.href = "index.html";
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


document.addEventListener('DOMContentLoaded', () => {
  
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.basket-btn');
    if (!btn) return;

    if (!btn.classList.contains('active')) {
      btn.classList.add('active');
      console.log('activate', btn);
    }
  });

  document.addEventListener('animationend', (e) => {
    if (!e.target.classList || !e.target.classList.contains('btn__text--second')) return;

    const btn = e.target.closest('.basket-btn');
    if (!btn) return;

    setTimeout(() => {
      btn.classList.remove('active');
      console.log('reset', btn);
    }, 1500);
  });
});

document.querySelector('.Close-word').addEventListener("click", () => {
    const cartSidebar = document.querySelector('.cart-container');
    cartSidebar.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.querySelector('.cart-button.default').style.pointerEvents = 'auto';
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
      <button style="order: 1;" title="delete card" class="delete-btn"><svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24"><path fill="red" d="M7.616 20q-.667 0-1.141-.475T6 18.386V6h-.5q-.213 0-.356-.144T5 5.499t.144-.356T5.5 5H9q0-.31.23-.54t.54-.23h4.46q.31 0 .54.23T15 5h3.5q.213 0 .356.144t.144.357t-.144.356T18.5 6H18v12.385q0 .666-.475 1.14t-1.14.475zm2.692-3q.213 0 .357-.144t.143-.356v-8q0-.213-.144-.356T10.307 8t-.356.144t-.143.356v8q0 .213.144.356q.144.144.356.144m3.385 0q.213 0 .356-.144t.143-.356v-8q0-.213-.144-.356Q13.904 8 13.692 8q-.213 0-.357.144t-.143.356v8q0 .213.144.356t.357.144"/></svg></button>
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
  let price;

  if (priceEl.querySelector(".line-through")) {
    const text = priceEl.childNodes[priceEl.childNodes.length - 1].textContent.trim();
    price = parseFloat(text.replace("$", ""));
  } else {
    price = parseFloat(priceEl.textContent.replace("$", ""));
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

renderCart();

let deadline = new Date("2025-12-01T00:00:00").getTime();

function vremya() {
  let now = new Date().getTime();
  let diff = deadline - now;

  if (diff <= 0) {
    clearInterval(timer);


    document.querySelectorAll('.sale-word').forEach(el => el.style.display = 'none');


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