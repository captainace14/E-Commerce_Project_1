const products = [
    { id: 1, name: "Apple Watch Star Light", price: 329, img: "img/1.jpeg" },
    { id: 2, name: "Apple Watch Forest Green", price: 329, img: "img/2.jpeg" },
    { id: 3, name: "Apple Watch Nike Edition", price: 359, img: "img/3.jpeg" },
    { id: 4, name: "IPhone 13 Rose Pink", price: 399, img: "img/4.jpeg" },
    { id: 5, name: "Apple Watch Pitch Black", price : 329, img:"img/5.jpeg"},
    { id: 6, name: "IPhone XR Product Red", price: 229, img:"img/6.jpeg"},
    { id: 7, name: "IPhone 15 Pro Max 128GB", price : 689, img:"img/7.jpeg"},
    { id: 8, name: "Apple Watch Scarlett Red", price : 329, img:"img/8.jpeg"}
];

// JSON.parse(): localStorage can only save data as string. This method converts string/text back as array/object to use it in our code
function Add_To_Cart(productId) {                           
    let cart = JSON.parse(localStorage.getItem('cart')) || [];              // Creating an empty array if a data structure named 'cart' doesn't exist converting into a JSON type
                                                                            // Also it asks the browser via localStorage:Do you have any saved data stored under the name 'cart'?
    const product = products.find(p => p.id === productId);            
    const existingItem = cart.find(item => item.id === productId);          // The find() method returns the value of the first element that passes a test.
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });                             // ... means -> Cloning an existing object. It helps us to keep the main object without moving or changing while we need to use
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added!`);
}
// JSON.stringify : converts related object into JSON format then converts it into string as one.

function Remove_from_Cart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    
     
    if (document.getElementById('cart-list')) renderCartPage();      // Refresh page if we are on cart page
}

function changeQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === productId);

    if(item){
        item.quantity += change;
        
      
        if (item.quantity <= 0) {
            Remove_from_Cart(productId);
            return;
            }
            }

    localStorage.setItem('cart', JSON.stringify(cart));
    // Re-render to show new numbers/prices
    renderCartPage();                                        
}

function renderCartPage() {
    const cartList = document.getElementById('cart-list');
    if (!cartList) return;

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartList.innerHTML = '';
    
    if (cart.length === 0) {
        cartList.innerHTML = '<div class="alert alert-info">Your cart is empty.</div>';
        updateSummary(0);
        return;
    }

    cart.forEach(item => {
         
        const html = `
            <li class="py-3 mb-2 border-top list-group-item">
                <div class="row align-items-center">
                    <div class="col-6">
                        <div class="d-flex align-items-center">
                            <img src="${item.img}" style="width: 100px" alt="">
                            <div class="ms-3">
                                <h6 class="mb-0">${item.name}</h6>
                                <button class="btn btn-sm btn-link text-danger text-decoration-none p-0" onclick="Remove_from_Cart(${item.id})">
                                    <i class="fa-solid fa-trash-can"></i> Delete
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="input-group input-group-sm" style="width: 120px;">
                            <button class="btn btn-outline-secondary" onclick="changeQuantity(${item.id}, -1)">-</button>
                            <input type="text" class="form-control text-center" value="${item.quantity}" readonly>
                            <button class="btn btn-outline-secondary" onclick="changeQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <div class="col-2">
                        <span class="fw-bold">${(item.price * item.quantity).toFixed(2)}£</span>
                    </div>
                </div>
            </li>   
        `;
        cartList.innerHTML += html;
    });

    Price_Calculations();
}

function Price_Calculations() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;
    cart.forEach(item => subtotal += (item.price * item.quantity));
    updateSummary(subtotal);
}

function updateSummary(subtotal) {
    const tax = subtotal * 0.20;
    const total = subtotal + tax;

    if(document.getElementById('summary-subtotal')) {
        document.getElementById('summary-subtotal').innerText = subtotal.toFixed(2) + '£';
        document.getElementById('summary-tax').innerText = tax.toFixed(2) + '£';                //toFixed():converts related element to string.
        document.getElementById('summary-total').innerText = total.toFixed(2) + '£';
    }
}

function addFavorite(productId) {
    let favs = JSON.parse(localStorage.getItem('favorites')) || [];
    if (!favs.includes(productId)) {
        favs.push(productId);
        localStorage.setItem('favorites', JSON.stringify(favs));
        alert("Added to favorites");
    } 
    else 
    {
        alert("Already in favorites");
    }
}

function renderFavoritesPage() {
    const favList = document.getElementById('favorites-list');
    if (!favList) return;

    const favIds = JSON.parse(localStorage.getItem('favorites')) || [];
    favList.innerHTML = '';

    if (favIds.length === 0) {
       favList.innerHTML = `
            <div class="alert alert-warning text-center" role="alert">
                There are no favorite products. <a href="index.html"> Start shopping.</a>
            </div>`;
            return;
    }
         //rendering list of items
    favIds.forEach(id => {
        const product = products.find(p => p.id === id);
        if (product) {
            const html = `
           <li class="py-3 mb-2 border-top list-group-item">
                    <div class="row align-items-center">
                        <div class="col-6">
                            <div class="d-flex align-items-center">
                                <img src="${product.img}" style="width: 100px; object-fit: cover;" alt="${product.name}">
                                <div class="ms-3">
                                    <a class="text-decoration-none" href="#">
                                    <h6 class="mb-1 text-dark">${product.name}</h6>
                                    </a>      

                                    <div class="mt-1">      
                                        <button onclick="removeFavorite(${product.id})" class="btn btn-link text-danger text-decoration-none p-0">
                                            <i class="fa-solid fa-trash-can"></i> Remove Favorite
                                        </button>
                                    </div>

                                </div>
                            </div>
                        </div>
                        
                        <div class="col-4 text-center">

                             <button onclick="Add_To_Cart(${product.id})" class="btn btn-warning btn-sm">
                                <i class="fa fa-shopping-basket me-1"></i> Add to Cart
                            </button>
                        </div>
                        
                        <div class="col-2">
                            <span class="fw-bold text-center">${product.price}£</span>
                        </div>
                    </div>
                </li>
            `;
            favList.innerHTML += html;
        }
    });
}

function removeFavorite(id) {
    let favs = JSON.parse(localStorage.getItem('favorites')) || []; //get current favorites
    favs = favs.filter(favId => favId !== id);          // filter out th product we want to delete
    localStorage.setItem('favorites', JSON.stringify(favs));    //save the new list back to storage
    renderFavoritesPage();                          //refresh the screen immediately        
}


function Payment_Status(){

    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    //check if cart is empty

    if(cart.length === 0){
        alert("Your cart is empty! Please add products first.");
    }
    //simulate payment process
    //In a dynamic website you would send data to a server here.

    const paymentMessage = document.getElementById('payment-message');

    if(paymentMessage){
        paymentMessage.innerText = "Payment Successful! Your order is being prepared...";
        paymentMessage.className = "alert alert-successful mt-3";
        paymentMessage.style.display = "block";
    }  else{
        alert("Payment Successful! Your order is being prepared...");
    }

     
    localStorage.removeItem('cart');        //after that clear the cart 

   
    setTimeout( () => {
            window.location.href = "index.html";
    }, 2000);



}
//"Please listen for a specific event to happen anywhere on this page, and when it does, run this specific function."
// Syntax ex: document.addEventListener(event name, method to run)
document.addEventListener('DOMContentLoaded', () => {
 
    renderCartPage();
    renderFavoritesPage();

    
    const payBtn = document.getElementById('checkout-btn');
    if(payBtn){
        payBtn.onclick = Payment_Status;
    }   
 
});