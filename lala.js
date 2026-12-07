const cart = {};

let cartTotal = 0;

let array = [
  {
    name: "chocolate chip cookie",
    price: 4.99,
    img: "ccc",
    id: "chocolatechip",
    sort: "chocolate",
    quantity: 7,
  },
  {
    name: "funfetti cookie",
    price: 4.99,
    img: "funfetti",
    id: "funfetti",
    sort: "sugar",
    quantity: 7,
  },
  {
    name: "red velvet cookie",
    price: 5.99,
    img: "redvelvet",
    id: "redvelvet",
    sort: "chocolate",
    quantity: 7,
  },
  {
    name: "sugar cookie",
    price: 3.99,
    img: "sugar",
    id: "sugar",
    sort: "sugar",
    quantity: 7,
  },
  {
    name: "strawberry shortcake cookie",
    price: 6.99,
    img: "strawberry",
    id: "strawberry",
    sort: "fruit",
    quantity: 7,
  },
  {
    name: "cheesecake cookie",
    price: 6.99,
    img: "cheesecake",
    id: "cheesecake",
    sort: "sugar",
    quantity: 7,
  },
  {
    name: "everything in the kitchen sink cookie",
    price: 6.99,
    img: "ksc",
    id: "kitchensink",
    sort: "chocolate",
    quantity: 7,
  },
  {
    name: "triple chocolate cookie",
    price: 5.99,
    img: "tcc",
    id: "triplechocolate",
    sort: "chocolate",
    quantity: 7,
  },
  {
    name: "white chocolate matcha cookie",
    price: 5.99,
    img: "matcha",
    id: "matcha",
    sort: "chocolate",
    quantity: 7,
  },
  {
    name: "suspicious cookie",
    price: 3.99,
    img: "suspicious",
    id: "suspicious",
    sort: "sugar",
    quantity: 7,
  },
  {
    name: "apple cider cookie",
    price: 4.99,
    img: "apple",
    id: "apple",
    sort: "fruity",
    quantity: 7,
  },
  {
    name: "black and white cookie",
    price: 4.99,
    img: "bnw",
    id: "blacknwhite",
    sort: "chocolate",
    quantity: 7,
  },
  {
    name: "butter cookies",
    price: 3.99,
    img: "butter",
    id: "butter",
    sort: "sugar",
    quantity: 7,
  },
  {
    name: "snickerdoodle cookie",
    price: 4.99,
    img: "snickerdoodle",
    id: "snickerdoodle",
    sort: "sugar",
    quantity: 7,
  },
  {
    name: "ugly macarons",
    price: 3.99,
    img: "macaroon",
    id: "uglymacaron",
    sort: "fruity",
    quantity: 7,
  },
  {
    name: "couture macarons",
    price: 7.99,
    img: "cutemacaron",
    id: "cutemacaron",
    sort: "fruity",
    quantity: 7,
  },
  {
    name: "spooky dirt cookie",
    price: 5.99,
    img: "dirt",
    id: "dirt",
    sort: "chocolate",
    quantity: 7,
  },
  {
    name: "peppermint hot chocolate cookie",
    price: 5.99,
    img: "cpc",
    id: "peppermint",
    sort: "chocolate",
    quantity: 7,
  },
  {
    name: "mia",
    price: 0.01,
    img: "miar",
    id: "miar",
    sort: "fruity",
    quantity: 7,
  },
  {
    name: "olivia",
    price: 0.01,
    img: "oliviar",
    id: "oliviar",
    sort: "fruity",
    quantity: 7,
  },
];

function inject() {
  for (let item of array) {
    const container = document.querySelector(".container");
    container.insertAdjacentHTML(
      "beforeend",
      `<div class="box" data-item="${item.id}" data-category="${item.sort}">
          <h2 class="box-title">${item.name}</h2>
          <img class="box-img" src="images/${item.img}.jpg" alt="" />
          <p id="price">$${item.price}</p>
          <button class="cookie">add to cart!</button>
          <button class="nocookie">remove from cart!</button>
        </div> `,
    );
  }
  let shopping = document.getElementById("shop");
  shopping.style.display = "none";
  const cookies = document.querySelectorAll(".cookie");
  cookies.forEach((button) =>
    button.addEventListener("click", function (event) {
      let cookie = event.target.closest(".box").getAttribute("data-item");
      console.log(cookie);
      addtoCart(array.find((item) => item.id === cookie));
    }),
  );
  const nocookies = document.querySelectorAll(".nocookie");
  nocookies.forEach((button) =>
    button.addEventListener("click", function (event) {
      let nonocookie = event.target.closest(".box").getAttribute("data-item");
      console.log(nonocookie);
      removefromCart(array.find((item) => item.id === nonocookie));
    }),
  );
  
}

const button = document.getElementById("shop");
button.addEventListener("click", function () {
  console.log("clicked");
  inject();
});

function addtoCart(item) {
  let amount = array[item.quantity];
  const shop = document.querySelector(".cart");
  if (item.quantity > 0) { 
    if (cart[item.id]) {
      if (cart[item.id].qty < Number(item.quantity)) {
        cart[item.id].qty++;
        cartTotal += cart[item.id].price;
        amount--;
        let quantity = document.getElementById(`${item.id}qty`);
        quantity.remove();
      } else {
        console.log("out of stock")
        let quantity = document.getElementById(`${item.id}qty`);
        quantity.remove();
      }
    } else {
      cart[item.id] = item;
      cart[item.id].qty = 1;
      cartTotal += cart[item.id].price;
      amount--;
    }
    shop.insertAdjacentHTML(
      "beforeend",
      `<div class = "cart-items" id = "${item.id}qty">Name: ${item.name} ($${item.price}) x ${item.qty}</div>`,
    );
  }  
  displaytotal();
}

function removefromCart(item) {
  const shop = document.querySelector(".cart");
  if (cart[item.id]) {
    cart[item.id].qty--;
    cartTotal -= cart[item.id].price;
    let quantity = document.getElementById(`${item.id}qty`);
    quantity.remove();
    if (cart[item.id].qty > 0) {
      shop.insertAdjacentHTML(
        "beforeend",
        `<div class = "cart-items" id = "${item.id}qty">Name: ${item.name} ($${item.price}) x ${item.qty}</div>`,
      );
    } else {
      /* let quantity = document.getElementById(`${item.id}qty`); */
      quantity.remove();
      /* cart[item.id] = item;
      cart[item.id].qty = 0; */
      /* cartTotal -= cart[item.id].price; */
      delete cart[item.id];
    }
  } 
  displaytotal();
}

const system = document.querySelectorAll(".filter");
system.forEach((button) =>
  button.addEventListener("click", function (event) {
    let filter = event.target.closest(".filter").getAttribute("data-item");
    console.log(filter);
    filterByCat(filter);
  }),
);

function filterByCat(category) {
  document.querySelectorAll(".box").forEach((box) => {
    let boxCat = box.getAttribute("data-category");
    if (boxCat === category) {
      box.style.display = "flex";
    } else {
      box.style.display = "none";
    }
  });
}

function displaytotal() {
  let total = document.getElementById("total");
  let totalamount = document.getElementById("total-price");
  totalamount.remove();
  total.insertAdjacentHTML(
    "beforeend",
    `<p id = "total-price">$${cartTotal.toFixed(2)}</p>`,
  );
}

const discount = document.querySelector("form");

discount.addEventListener("submit", function (event) {
  event.preventDefault();
  let coupon = document.getElementById("coupon");
  couponcodes(coupon.value);
  console.log(coupon);
  displaytotal();
});

let couponquantity = 0

function couponcodes(coupon) {
  if (
    coupon === "bigfatcookies" && couponquantity === 0 ||
    coupon === "COOKIES" && couponquantity === 0 ||
    coupon === "aaghhhh" && couponquantity === 0
  ) {
    console.log("10% off");
    cartTotal = (cartTotal * 0.9);
    console.log(cartTotal);
    couponquantity += 1;
  } else {
    console.log("invalid coupon code or no more coupons available haha what a loser");
  }
}
