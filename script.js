/* RGUKT CAMPUS CANTEEN
   WT LAB TASK - 03 EXTENSION
   JavaScript Libraries:
   1. Typed.js
   2. Particles.js
   3. Vanilla Tilt.js
*/

// GLOBAL VARIABLES
const canteenName = "RGUKT Campus Canteen";
const GST_RATE = 0.05;

let cart = [];

// MODULE 1: VARIABLES AND SCOPE

function exploreScope() {
  var legacyMessage = "var: function-scoped declaration";
  let foodItem = "Veg Fried Rice";
  const foodPrice = 80;

  const globalScope = canteenName;

  function functionScopeDemo() {
    let temporaryBill = foodPrice * 2;

    return "Function scope: temporary bill for 2 Fried Rice = ₹" +
      temporaryBill;
  }

  if (true) {
    let blockDiscount = 10;
    const blockGST = 5;

    console.log("Block scope values:", blockDiscount, blockGST);
  }

  function lexicalOuter() {
    let outerCartTotal = 250;

    function lexicalInner() {
      return outerCartTotal;
    }

    return lexicalInner();
  }

  const output =
    legacyMessage +
    "\nlet: " + foodItem +
    "\nconst price: ₹" + foodPrice +
    "\nGlobal scope: " + globalScope +
    "\n" + functionScopeDemo() +
    "\nLexical scope inner function can access outer value: ₹" +
    lexicalOuter();

  document.getElementById("scopeOutput").textContent = output;

  console.log(output);
}

// MODULE 2: FUNCTIONS

function calculateTotal(price, quantity) {
  return price * quantity;
}

const calculateGST = function(amount) {
  return amount * GST_RATE;
};

const calculateDiscount = amount => amount * 0.10;

function runFunctionDeclaration() {
  document.getElementById("functionOutput").textContent =
    "Function declaration calculateTotal(100, 2) = ₹" +
    calculateTotal(100, 2);
}

function runFunctionExpression() {
  document.getElementById("functionOutput").textContent =
    "Function expression calculateGST(500) = ₹" +
    calculateGST(500).toFixed(2);
}

function runArrowFunction() {
  document.getElementById("functionOutput").textContent =
    "Arrow function calculateDiscount(500) = ₹" +
    calculateDiscount(500).toFixed(2);
}

function runIIFE() {
  (function() {
    document.getElementById("functionOutput").textContent =
      "IIFE executed immediately: Canteen app initialized!";

    console.log("Canteen Application Initialized");
  })();
}

function welcome() {
  return "Welcome to " + canteenName;
}

function showOrderMessage() {
  console.log("Order placed successfully");
}

// Anonymous Function

document.getElementById("anonymousBtn").addEventListener("click", function() {
  document.getElementById("functionOutput").textContent =
    "Anonymous function executed using addEventListener!";
});

// MODULE 3: JAVASCRIPT EVENTS

const mouseTest = document.getElementById("mouseTest");

mouseTest.addEventListener("click", function() {
  document.getElementById("mouseOutput").textContent =
    "click event detected!";
});

mouseTest.addEventListener("dblclick", function() {
  document.getElementById("mouseOutput").textContent =
    "dblclick event detected!";
});

mouseTest.addEventListener("mouseover", function() {
  document.getElementById("eventCard").style.background = "#dbeafe";
});

mouseTest.addEventListener("mouseout", function() {
  document.getElementById("eventCard").style.background = "#f8fafc";
});

document.addEventListener("keydown", function(event) {
  document.getElementById("keyboardOutput").textContent =
    "keydown: " + event.key;
});

document.getElementById("eventSearch").addEventListener("input", function() {
  document.getElementById("formOutput").textContent =
    "input event value: " + this.value;
});

document.getElementById("eventSearch").addEventListener("keyup", function(event) {
  document.getElementById("keyboardOutput").textContent =
    "keyup: " + event.key;
});

const demoName = document.getElementById("demoName");

demoName.addEventListener("focus", () => {
  demoName.style.background = "#dbeafe";
});

demoName.addEventListener("blur", () => {
  demoName.style.background = "white";

  document.getElementById("formOutput").textContent =
    "blur event: name field lost focus";
});

// MODULE 4: EVENT TRIGGERS AND HANDLING

function inlineTrigger() {
  document.getElementById("triggerOutput").textContent =
    "Inline onclick handler executed.";
}

document.getElementById("domPropertyBtn").onclick = function() {
  document.getElementById("triggerOutput").textContent =
    "DOM event property onclick executed.";
};

const listenerFunction = function() {
  document.getElementById("triggerOutput").textContent =
    "addEventListener handler executed.";
};

document.getElementById("listenerBtn").addEventListener(
  "click",
  listenerFunction
);

document.getElementById("removeListenerBtn").addEventListener("click", function() {
  document.getElementById("listenerBtn").removeEventListener(
    "click",
    listenerFunction
  );

  document.getElementById("triggerOutput").textContent =
    "Listener removed. The addEventListener button will no longer respond.";
});

document.getElementById("autoAddBtn").addEventListener("click", function() {
  document.querySelector(".food-card button")?.click();

  document.getElementById("triggerOutput").textContent =
    "click() triggered the first menu Add to Cart button.";
});

const cartElement = document.getElementById("cartItems");

cartElement.addEventListener("cartUpdated", function() {
  document.getElementById("triggerOutput").textContent =
    "dispatchEvent(): Cart updated event received.";
});

document.getElementById("dispatchBtn").addEventListener("click", function() {
  cartElement.dispatchEvent(new Event("cartUpdated"));
});

document.addEventListener("orderPlaced", function(event) {
  document.getElementById("triggerOutput").textContent =
    "CustomEvent received: Order #" +
    event.detail.orderId +
    " status: " +
    event.detail.status;
});

document.getElementById("customEventBtn").addEventListener("click", function() {
  document.dispatchEvent(new CustomEvent("orderPlaced", {
    detail: {
      orderId: 101,
      status: "Success"
    }
  }));
});

// MODULE 5: POPUP BOXES

function showAlert() {
  alert("Welcome! Alert popup demonstration.");
}

function confirmDemo() {
  const result = confirm("Do you want to confirm this demo order?");

  document.getElementById("popupOutput").textContent =
    result ? "Order Confirmed" : "Order Cancelled";
}

function askCustomerName() {
  const customerName = prompt("Please enter your name:");

  document.getElementById("popupOutput").textContent =
    customerName
      ? "Welcome, " + customerName + "!"
      : "Name entry cancelled.";
}

// MINI APPLICATION: FOOD MENU AND CART

const foods = [
  { id: 1, name: "Fried Rice", price: 80, image:"assets/friderice.jpeg"},
  { id: 2, name: "Chicken Biryani", price: 150,image:"assets/biryani.jpeg" },
  { id: 3, name: "Masala Dosa", price: 60, image:"assets/dosa.jpeg" },
  { id: 4, name: "Sandwich", price: 50,image:"assets/sandwich.jpeg"},
  { id: 5, name: "Fresh Juice", price: 40,image:"assets/juice.jpeg" }
];

// RENDER FOOD MENU

function renderMenu(list = foods) {
  const menu = document.getElementById("foodMenu");

  menu.innerHTML = "";

  list.forEach(food => {
    const card = document.createElement("article");

    card.className = "food-card";

    card.innerHTML = `
     <img
        src="${food.image}"
        alt="${food.name}"
        class="food-image"
    onerror="this.style.display='none'">
    <h3>${food.name}</h3>
    <p class="price">${food.price}</p>
    <button data-food-id="${food.id}">Add to Cart</button>
    `;

    card.querySelector("button").addEventListener("click", function() {
      addToCart(food.id, 1);
    });

    card.addEventListener("dblclick", function() {
      document.getElementById("cartNotice").textContent =
        food.name + " costs ₹" + food.price + ".";
    });

    // LIBRARY 3: VANILLA TILT.JS
    // Apply 3D tilting effect to food cards

    if (window.VanillaTilt) {
      VanillaTilt.init(card, {
        max: 12,
        speed: 400,
        glare: true,
        "max-glare": 0.3
      });
    }

    menu.appendChild(card);
  });
}

// ADD FOOD TO CART

function addToCart(foodId, quantity) {
  const food = foods.find(item => item.id === foodId);

  const existing = cart.find(item => item.id === foodId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      ...food,
      quantity: quantity
    });
  }

  renderCart();

  document.getElementById("cartNotice").textContent =
    food.name + " added to cart.";

  cartElement.dispatchEvent(new Event("cartUpdated"));
}

// CHANGE QUANTITY

function changeQuantity(foodId, change) {
  const item = cart.find(food => food.id === foodId);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(food => food.id !== foodId);
  }

  renderCart();
}

// REMOVE ITEM

function removeItem(foodId) {
  cart = cart.filter(food => food.id !== foodId);

  renderCart();

  document.getElementById("cartNotice").textContent =
    "Item removed from cart.";
}

// RENDER CART AND CALCULATE BILL

function renderCart() {
  const container = document.getElementById("cartItems");

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
  }

  cart.forEach(item => {
    const row = document.createElement("div");

    row.className = "cart-row";

    row.innerHTML = `
      <div>
        <b>${item.name}</b><br>
        ₹${item.price} × ${item.quantity}
        = ₹${item.price * item.quantity}
      </div>

      <div class="qty-controls">
        <button aria-label="Decrease quantity">−</button>
        <b>${item.quantity}</b>
        <button aria-label="Increase quantity">+</button>
        <button class="remove">Remove</button>
      </div>
    `;

    const buttons = row.querySelectorAll("button");

    buttons[0].addEventListener("click", () => {
      changeQuantity(item.id, -1);
    });

    buttons[1].addEventListener("click", () => {
      changeQuantity(item.id, 1);
    });

    buttons[2].addEventListener("click", () => {
      removeItem(item.id);
    });

    container.appendChild(row);
  });

  // BILL CALCULATION

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discount = calculateDiscount(subtotal);

  const taxableAmount = subtotal - discount;

  const gst = calculateGST(taxableAmount);

  const grandTotal = taxableAmount + gst;

  document.getElementById("subtotal").textContent =
    "₹" + subtotal.toFixed(2);

  document.getElementById("discount").textContent =
    "₹" + discount.toFixed(2);

  document.getElementById("gst").textContent =
    "₹" + gst.toFixed(2);

  document.getElementById("grandTotal").textContent =
    "₹" + grandTotal.toFixed(2);
}

// FOOD SEARCH

document.getElementById("foodSearch").addEventListener("input", function() {
  const searchText = this.value.toLowerCase();

  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(searchText)
  );

  renderMenu(filteredFoods);
});

// PLACE ORDER

document.getElementById("placeOrderBtn").addEventListener("click", function() {
  if (cart.length === 0) {
    alert("Your cart is empty. Please add food items first.");
    return;
  }

  const confirmation = confirm(
    "Do you want to place your canteen order?"
  );

  if (!confirmation) return;

  const customerName = prompt("Enter your name:");

  if (!customerName || !customerName.trim()) {
    alert("Order cancelled. Customer name is required.");
    return;
  }

  const orderId = Math.floor(1000 + Math.random() * 9000);

  alert(
    "Order placed successfully! Thank you, " +
    customerName +
    "."
  );

  document.getElementById("cartNotice").textContent =
    "Success! Order #" +
    orderId +
    " placed by " +
    customerName +
    ".";

  document.dispatchEvent(new CustomEvent("orderPlaced", {
    detail: {
      orderId: orderId,
      status: "Success"
    }
  }));

  cart = [];

  renderCart();

  showOrderMessage();
});

// LIBRARY 1: TYPED.JS
// LIBRARY 2: PARTICLES.JS
// INITIALIZE APPLICATION

(function initializeCanteen() {

  document.getElementById("greeting").textContent = welcome();

  renderMenu();

  renderCart();

  // Typed.js animated welcome messages

  if (window.Typed) {
    new Typed("#typedText", {
      strings: [
        "Welcome to RGUKT Canteen!",
        "Order Your Favourite Food!",
        "Fresh Food, Happy Campus!"
      ],

      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
      loop: true
    });
  }

  // Particles.js animated background

  if (window.particlesJS) {
    particlesJS("particles-js", {

      particles: {
        number: {
          value: 50,
          density: {
            enable: true,
            value_area: 800
          }
        },

        color: {
          value: "#fbbf24"
        },

        shape: {
          type: "circle"
        },

        opacity: {
          value: 0.5
        },

        size: {
          value: 3,
          random: true
        },

        line_linked: {
          enable: true,
          distance: 150,
          color: "#ffffff",
          opacity: 0.3,
          width: 1
        },

        move: {
          enable: true,
          speed: 2,
          direction: "none",
          random: false,
          straight: false,
          out_mode: "out"
        }
      },

      interactivity: {
        detect_on: "canvas",

        events: {
          onhover: {
            enable: true,
            mode: "grab"
          },

          onclick: {
            enable: true,
            mode: "push"
          },

          resize: true
        },

        modes: {
          grab: {
            distance: 140,
            line_linked: {
              opacity: 0.5
            }
          },

          push: {
            particles_nb: 4
          }
        }
      },

      retina_detect: true

    });
  }

  console.log("RGUKT Canteen Application Initialized");

})();
