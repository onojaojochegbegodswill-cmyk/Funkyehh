let userCart = JSON.parse(localStorage.getItem("userCart")) || [];
let total = 0;

$(document).on("click", ".remove", function () {
  let index = $(this).data("index");
  userCart.splice(index, 1);
  console.log(userCart);

  localStorage.setItem("userCart", JSON.stringify(userCart));
  $(".cart").html("");
  userCart.forEach((item, index) => {
    let subtotal = item.price * item.quantity;
    let quantity = item.quantity;
    total += subtotal;
    $(".cart").append(`
          <div class="cart-item d-flex align-items-center gap-3 py-3">
            <img src="${item.pic}" class="cart-img" alt="">
            <div class="flex-grow-1">
                <h6 class="cart-name mb-1">${item.name}</h6>
                <p class="cart-price mb-3">Price:  $${item.price}</p>
                <p>ITEM TOTAL: $${subtotal}</p>

                <div class="d-flex align-items-center gap-3">
                    <button class="sub cart-btn" data-index="${index}">-</button>
                    <span class="quantity">${quantity}</span>
                    <button class="add cart-btn"data-index="${index}" >+</button>
                    <button class="remove  btn bi bi-trash" data-index="${index}"></button>
                </div>
            </div>
        </div>
        `);
  });
  total = 0;
  userCart.forEach((item) => {
    let subtotal = item.price * item.quantity;
    total += subtotal;
  });
  $("#total").text(total);
});
$(document).on("click", ".add", function () {
  let index = $(this).data("index");
  userCart[index].quantity++;
  localStorage.setItem("userCart", JSON.stringify(userCart));
  $(".cart").html("");
  userCart.forEach((item, index) => {
    let subtotal = item.price * item.quantity;
    let quantity = item.quantity;
    total += subtotal;
    $(".cart").append(`
          <div class="cart-item d-flex align-items-center gap-3 py-3">
            <img src="${item.pic}" class="cart-img" alt="">
            <div class="flex-grow-1">
                <h6 class="cart-name mb-1">${item.name}</h6>
                <p class="cart-price mb-3">Price:  $${item.price}</p>
                <p>ITEM TOTAL: $${subtotal}</p>

                <div class="d-flex align-items-center gap-3">
                    <button class="sub cart-btn" data-index="${index}">-</button>
                    <span class="quantity">${quantity}</span>
                    <button class="add cart-btn"data-index="${index}" >+</button>
                    <button class="remove  btn bi bi-trash" data-index="${index}"></button>
                </div>
            </div>
        </div>
        `);
  });
  total = 0;
  userCart.forEach((item) => {
    let subtotal = item.price * item.quantity;
    total += subtotal;
  });
  $("#total").text(total);
});
$(document).on("click", ".sub", function () {
  let index = $(this).data("index");
  if (userCart[index].quantity == 1) {
    userCart.splice(index,1)
  }else{
    userCart[index].quantity--;
  }

  localStorage.setItem("userCart", JSON.stringify(userCart));
  $(".cart").html("");
  userCart.forEach((item, index) => {
    let subtotal = item.price * item.quantity;
    let quantity = item.quantity;
    total += subtotal;
    $(".cart").append(`
          <div class="cart-item d-flex align-items-center gap-3 py-3">
            <img src="${item.pic}" class="cart-img" alt="">
            <div class="flex-grow-1">
                <h6 class="cart-name mb-1">${item.name}</h6>
                <p class="cart-price mb-3">Price:  $${item.price}</p>
                <p>ITEM TOTAL: $${subtotal}</p>

                <div class="d-flex align-items-center gap-3">
                    <button class="sub cart-btn" data-index="${index}">-</button>
                    <span class="quantity">${quantity}</span>
                    <button class="add cart-btn"data-index="${index}" >+</button>
                    <button class="remove  btn bi bi-trash" data-index="${index}"></button>
                </div>
            </div>
        </div>
        `);
  });
  total = 0;
  userCart.forEach((item) => {
    let subtotal = item.price * item.quantity;
    total += subtotal;
  });
  $("#total").text(total);
});

userCart.forEach((item, index) => {
  let subtotal = item.price * item.quantity;
  let quantity = item.quantity;
  total += subtotal;
  $(".cart").append(`
          <div class="cart-item d-flex align-items-center gap-3 py-3">
            <img src="${item.pic}" class="cart-img" alt="">
            <div class="flex-grow-1">
                <h6 class="cart-name mb-1">${item.name}</h6>
                <p class="cart-price mb-3">Price:  $${item.price}</p>
                <p>ITEM TOTAL: $${subtotal}</p>

                <div class="d-flex align-items-center gap-3">
                    <button class="sub cart-btn" data-index="${index}">-</button>
                    <span class="quantity">${quantity}</span>
                    <button class="add cart-btn"data-index="${index}" >+</button>
                    <button class="remove  btn bi bi-trash" data-index="${index}"></button>
                </div>
            </div>
        </div>
        `);
});
total = 0;
userCart.forEach(item=> {
    let subtotal = item.price * item.quantity
    total += subtotal;
    $("#total").text(total)
});