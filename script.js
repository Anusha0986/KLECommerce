// =========================
// KLECommerce JavaScript
// =========================

console.log("Welcome to KLECommerce Website");

// -------------------------
// Search Functionality
// -------------------------

let searchBtn = document.querySelector(
    '.search input[type="submit"]'
);

let searchBox = document.querySelector(
    '.search input[type="text"]'
);

searchBtn.addEventListener("click", function () {

    let product = searchBox.value;

    if (product === "") {

        alert("Please enter a product name");

    } else {

        alert("Searching for : " + product);

    }

});


// -------------------------
// Add To Cart Functionality
// -------------------------

let cartCount = 0;

let cartElement = document.querySelector(
    ".account b:last-child"
);

let cartButtons = document.querySelectorAll(
    '.product input[type="button"]'
);

cartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        cartCount++;

        cartElement.textContent =
            "Cart (" + cartCount + ")";

        alert("Product Added Successfully");

    });

});


// -------------------------
// Login Functionality
// -------------------------

let accountItems =
    document.querySelectorAll(".account b");

accountItems[0].addEventListener(
    "click",
    function () {

        alert("Login Page Coming Soon");

    }
);


// -------------------------
// Register Functionality
// -------------------------

accountItems[1].addEventListener(
    "click",
    function () {

        alert("Register Page Coming Soon");

    }
);


// -------------------------
// Category Menu
// -------------------------

let categories =
    document.querySelectorAll(
        ".categories div"
    );

categories.forEach(function (category) {

    category.addEventListener(
        "click",
        function () {

            alert(
                "Selected Category : " +
                this.innerText
            );

        }
    );

});


// -------------------------
// Product Hover Effect
// -------------------------

let products =
    document.querySelectorAll(".product");

products.forEach(function (product) {

    product.addEventListener(
        "mouseenter",
        function () {

            this.style.transform =
                "scale(1.05)";

            this.style.transition =
                "0.3s";
        }
    );

    product.addEventListener(
        "mouseleave",
        function () {

            this.style.transform =
                "scale(1)";
        }
    );

});


// -------------------------
// Welcome Message
// -------------------------

window.onload = function () {

    console.log(
        "KLECommerce Website Loaded Successfully"
    );

};


// -------------------------
// Footer Click Event
// -------------------------

let footer =
    document.querySelector(".footer");

footer.addEventListener(
    "click",
    function () {

        alert(
            "Thank You For Visiting KLECommerce"
        );

    }
);