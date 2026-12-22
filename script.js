/* RGUKT CAMPUS CANTEEN
   WT LAB TASK - 03
*/

// GLOBAL VARIABLES
const canteenName = "RGUKT Campus Canteen";
const GST_RATE = 0.05;
let cart = [];

// MODULE 1: VARIABLES AND SCOPE
function exploreScope() {
    var message = "var: Function Scoped Variable";
    let foodItem = "Veg Fried Rice";
    const foodPrice = 80;

    function functionScope() {
        let bill = foodPrice * 2;
        return "Function Scope Bill: ₹" + bill;
    }

    if (true) {
        let discount = 10;
        const gst = 5;
        console.log(discount, gst);
    }

    function outerFunction() {
        let total = 250;

        function innerFunction() {
            return total;
        }

        return innerFunction();
    }

    let output =
        message +
        "\nlet: " + foodItem +
        "\nconst Price: ₹" + foodPrice +
        "\nGlobal Scope: " + canteenName +
        "\n" + functionScope() +
        "\nLexical Scope: ₹" + outerFunction();

    document.getElementById("scopeOutput").textContent = output;
    console.log(output);
}

// MODULE 2: FUNCTIONS

function calculateTotal(price, quantity) {
    return price * quantity;
}

function runFunctionDeclaration() {
    document.getElementById("functionOutput").textContent =
        "Total = ₹" + calculateTotal(100, 2);
}

const calculateGST = function(amount) {
    return amount * GST_RATE;
};

function runFunctionExpression() {
    document.getElementById("functionOutput").textContent =
        "GST = ₹" + calculateGST(500).toFixed(2);
}

const calculateDiscount = amount => amount * 0.10;

function runArrowFunction() {
    document.getElementById("functionOutput").textContent =
        "Discount = ₹" + calculateDiscount(500).toFixed(2);
}

document.getElementById("anonymousBtn")
.addEventListener("click", function() {
    document.getElementById("functionOutput").textContent =
        "Anonymous Function Executed!";
});

function runIIFE() {
    (function() {
        document.getElementById("functionOutput").textContent =
            "IIFE Executed: Application Initialized!";
    })();
}

// MODULE 3: JAVASCRIPT EVENTS

const mouseTest = document.getElementById("mouseTest");

mouseTest.addEventListener("click", function() {
    document.getElementById("mouseOutput").textContent =
        "Click Event Detected!";
});

mouseTest.addEventListener("dblclick", function() {
    document.getElementById("mouseOutput").textContent =
        "Double Click Event Detected!";
});

mouseTest.addEventListener("mouseover", function() {
    document.getElementById("eventCard").style.background = "#dbeafe";
});

mouseTest.addEventListener("mouseout", function() {
    document.getElementById("eventCard").style.background = "#f1f5f9";
});

document.addEventListener("keydown", function(event) {
    document.getElementById("keyboardOutput").textContent =
        "Key Pressed: " + event.key;
});

document.getElementById("eventSearch")
.addEventListener("input", function() {
    document.getElementById("formOutput").textContent =
        "Input Value: " + this.value;
});

document.getElementById("eventSearch")
.addEventListener("keyup", function(event) {
    document.getElementById("keyboardOutput").textContent =
        "Key Released: " + event.key;
});

const demoName = document.getElementById("demoName");

demoName.addEventListener("focus", function() {
    demoName.style.background = "#dbeafe";
});

demoName.addEventListener("blur", function() {
    demoName.style.background = "white";

    document.getElementById("formOutput").textContent =
        "Blur Event: Input Field Lost Focus";
});

// MODULE 4: EVENT TRIGGERS

function inlineTrigger() {
    document.getElementById("triggerOutput").textContent =
        "Inline Event Executed!";
}

document.getElementById("domPropertyBtn").onclick = function() {
    document.getElementById("triggerOutput").textContent =
        "DOM Event Property Executed!";
};

const listenerFunction = function() {
    document.getElementById("triggerOutput").textContent =
        "Event Listener Executed!";
};

document.getElementById("listenerBtn")
.addEventListener("click", listenerFunction);

document.getElementById("removeListenerBtn")
.addEventListener("click", function() {
    document.getElementById("listenerBtn")
    .removeEventListener("click", listenerFunction);

    document.getElementById("triggerOutput").textContent =
        "Event Listener Removed!";
});

document.getElementById("autoAddBtn")
.addEventListener("click", function() {
    const firstButton = document.querySelector(".food-card button");

    if (firstButton) {
        firstButton.click();
    }

    document.getElementById("triggerOutput").textContent =
        "Auto Add to Cart Triggered!";
});

const cartElement = document.getElementById("cartItems");

cartElement.addEventListener("cartUpdated", function() {
    document.getElementById("triggerOutput").textContent =
        "Cart Updated Event Received!";
});

document.getElementById("dispatchBtn")
.addEventListener("click", function() {
    cartElement.dispatchEvent(new Event("cartUpdated"));
});

document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerOutput").textContent =
        "Order ID: " + event.detail.orderId +
        " Status: " + event.detail.status;
});

document.getElementById("customEventBtn")
.addEventListener("click", function() {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);
});

// MODULE 5: POPUP BOXES

function showAlert() {
    alert("Welcome to RGUKT Campus Canteen!");
}

function confirmDemo() {
    let result = confirm("Do you want to confirm the order?");

    if (result) {
        document.getElementById("popupOutput").textContent =
            "Order Confirmed!";
    } else {
        document.getElementById("popupOutput").textContent =
            "Order Cancelled!";
    }
}

function askCustomerName() {
    let customerName = prompt("Enter your name:");

    if (customerName) {
        document.getElementById("popupOutput").textContent =
            "Welcome, " + customerName + "!";
    }
}

// FOOD MENU AND SHOPPING CART

const foods = [
    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        image: "assets/friderice.jpeg"
    },
    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        image: "assets/biryani.jpeg"
    },
    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        image: "assets/dosa.jpeg"
    },
    {
        id: 4,
        name: "Sandwich",
        price: 50,
        image: "assets/sandwich.jpeg"
    },
    {
        id: 5,
        name: "Fresh Juice",
        price: 50,
        image: "assets/juice.jpeg"
    },
    {
        id: 6,
        name: "chicken Noodles",
        price: 90,
        image: "assets/chicken noodle.jpeg"
    },
    {
        id: 7,
        name: "poori",
        price: 50,
        image: "assets/poori.jpeg"
    },
    {
        id: 8,
        name: "samosa",
        price: 20,
        image: "assets/samosa.jpeg"
    },
    
];

// DISPLAY FOOD MENU

function renderMenu(list = foods) {
    const menu = document.getElementById("foodMenu");
    menu.innerHTML = "";

    list.forEach(function(food) {
        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <img src="${food.image}" alt="${food.name}" class="food-img">
            <h3>${food.name}</h3>
            <p class="price">₹${food.price}</p>
            <button>Add to Cart</button>
        `;

        const foodImage = card.querySelector(".food-img");

        foodImage.addEventListener("error", function() {
            foodImage.style.display = "none";

            const fallback = document.createElement("div");
            fallback.className = "emoji";
            fallback.textContent = "";

            foodImage.insertAdjacentElement("afterend", fallback);
        });

        card.querySelector("button")
        .addEventListener("click", function() {
            addToCart(food.id, 1);
        });

        card.addEventListener("dblclick", function() {
            document.getElementById("cartNotice").textContent =
                food.name + " Price: ₹" + food.price;
        });

        menu.appendChild(card);
    });
}

// ADD TO CART

function addToCart(foodId, quantity) {
    const food = foods.find(function(item) {
        return item.id === foodId;
    });

    if (!food) return;

    const existing = cart.find(function(item) {
        return item.id === foodId;
    });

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
        food.name + " Added to Cart!";

    cartElement.dispatchEvent(new Event("cartUpdated"));
}

// INCREASE AND DECREASE QUANTITY

function changeQuantity(foodId, change) {
    const item = cart.find(function(food) {
        return food.id === foodId;
    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(function(food) {
            return food.id !== foodId;
        });
    }

    renderCart();
}

// REMOVE ITEM

function removeItem(foodId) {
    cart = cart.filter(function(food) {
        return food.id !== foodId;
    });

    renderCart();
}

// DISPLAY CART AND CALCULATE BILL

function renderCart() {
    const container = document.getElementById("cartItems");
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function(item) {
        const row = document.createElement("div");
        row.className = "cart-row";

        row.innerHTML = `
            <div>
                <b>${item.name}</b><br>
                ₹${item.price} × ${item.quantity}
                = ₹${item.price * item.quantity}
            </div>

            <div class="qty-controls">
                <button>−</button>
                <b>${item.quantity}</b>
                <button>+</button>
                <button class="remove">Remove</button>
            </div>
        `;

        const buttons = row.querySelectorAll("button");

        buttons[0].addEventListener("click", function() {
            changeQuantity(item.id, -1);
        });

        buttons[1].addEventListener("click", function() {
            changeQuantity(item.id, 1);
        });

        buttons[2].addEventListener("click", function() {
            removeItem(item.id);
        });

        container.appendChild(row);
    });

    const subtotal = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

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

// SEARCH FOOD ITEMS

document.getElementById("foodSearch")
.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filteredFoods = foods.filter(function(food) {
        return food.name.toLowerCase().includes(searchText);
    });

    renderMenu(filteredFoods);
});

// PLACE ORDER

document.getElementById("placeOrderBtn")
.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your Cart is Empty!");
        return;
    }

    const confirmation = confirm("Do you want to place the order?");

    if (!confirmation) return;

    const customerName = prompt("Enter your name:");

    if (!customerName || !customerName.trim()) {
        alert("Customer Name is Required!");
        return;
    }

    const orderId = Math.floor(1000 + Math.random() * 9000);

    alert(
        "Order Placed Successfully! Thank you, " +
        customerName + "."
    );

    document.getElementById("cartNotice").textContent =
        "Order #" + orderId +
        " placed successfully by " + customerName;

    document.dispatchEvent(
        new CustomEvent("orderPlaced", {
            detail: {
                orderId: orderId,
                status: "Success"
            }
        })
    );

    cart = [];
    renderCart();
});

// IIFE - APPLICATION INITIALIZATION

(function initializeCanteen() {
    document.getElementById("greeting").textContent =
        "Welcome to " + canteenName;

    renderMenu();
    renderCart();

    console.log("Canteen Application Initialized");
})();