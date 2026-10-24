const products = [
  {
    name: "BINI - Red COT Oversized T-Shirt",
    price: 55,
    image: "images/cot_oversized_shirt.png",
  },
  {
    name: "Cherry On Top Organic Bucket Hat",
    price: 36,
    image: "images/cot_bucket_hat.png",
  },
  {
    name: "Cherry On Top Eco Tote Bag",
    price: 37,
    image: "images/cot_tote_bag.png",
  },
];

const shoppingCart = []; //this is where products that are added to cart are stored

//constants
const prodNamesPara = document.querySelectorAll(".product-name");
const prodPricesPara = document.querySelectorAll(".product-price");
const prodImageImg = document.querySelectorAll(".product-image");
const addToCartBtn = document.querySelectorAll(".addToCartBtn");
const cartContainer = document.querySelector(".cart-container");

for (let x in products) { // display the name, price, and image in product list 
  prodNamesPara[x].textContent = products[x].name;
  prodPricesPara[x].textContent = `P${products[x].price.toFixed(2)}`;
  prodImageImg[x].setAttribute("src", products[x].image);
}

addToCartBtn.forEach((button, index) => {
  button.addEventListener("click", () => {
    addToCart(products[index]);
  });
});

function addToCart(product) {
  shoppingCart.push(product);
  updateCart();
}

function updateCart() {
  cartContainer.innerHTML = ""; //para ma refresh ag display sa shopping cart
  const totalPara = document.querySelector(".total-display");
  let total = 0;
  shoppingCart.forEach((product,index) => {
    const imgContainer = document.createElement("img");
    const nameContainer = document.createElement("p");
    const priceContainer = document.createElement("p");
    const quantityInput = document.createElement("input");
    const removeBtn = document.createElement("button");

    // set quantityInput attribute to ('type','number') here
    imgContainer.src = product.image;
    imgContainer.style.width = "250px";
    imgContainer.style.height = "250px";
    nameContainer.textContent = product.name;
    priceContainer.textContent = `P${product.price.toFixed(2)}`;
    removeBtn.textContent = "Remove";
    removeBtn.classList.add(`remove-button`);
    removeBtn.addEventListener("click", () => {
        shoppingCart.splice(index,1); // remove a product from the cart based on index
        updateCart();
    });
    
    cartContainer.appendChild(imgContainer);
    cartContainer.appendChild(nameContainer);
    cartContainer.appendChild(priceContainer);
    cartContainer.appendChild(quantityInput)
    cartContainer.appendChild(removeBtn);

    total += product.price; // calculate total
  });
    
  totalPara.textContent = `P${total.toFixed(2)}`; // display sa price
}
