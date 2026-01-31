//E-Commerce Functionality File
//Handle Cart, Authentication, Search-Box, Favorites and Pricing


//Mocking the DB (Static)

const products = [
    {id: 1, name: "Apple Watch Star Light", price: 329, img: "img/1.jpeg"},
    {id: 2, name: "Apple Watch Forest Green", price: 329, img: "img/2.jpeg"},
    {id: 3, name: "Apple Watch Nike", price: 359, img: "img/3.jpeg"},
    {id: 4, name: "IPhone 13 Case", price: 399, img: "img/4.jpeg"},
    { id: 5, name: "Apple Watch Pitch Black", price : 329, img:"img/5.jpeg"},
    { id: 6, name: "IPhone XR Product Red", price: 229, img:"img/6.jpeg"},
    { id: 7, name: "IPhone 15 Pro Max 128GB", price : 689, img:"img/7.jpeg"},
    { id: 8, name: "Apple Watch Scarlett Red", price : 329, img:"img/8.jpeg"}
]

// Authentication (Register, Login, Delete)


const Auth = {
    register : (email, password) => {
        if(localStorage.getItem(email)){
            alert("User already exists.")
            return false;
        }
            //LocalStorage: stores key/value pairs in related browser
            //alert:Displays a message box at the top of our browser
            //JSON.stringify : converts related object into JSON format then converts it into string as one.
        const user = {email, password, cart: [], favorites: [] };
        localStorage.setItem(email, JSON.stringify(user));
        localStorage.setItem('currentUser', email);
        alert('Registration Successful!');
    },

    login: (email, password) => {
        const user = JSON.parse(localStorage.getItem(email));
        if(user && user.password == password){
            localStorage.setItem('currentUser', email);
            alert("Welcome again" + user.name + "!");
            location.reload();
        }   else{
            alert("Invalid credentials.")
        }
    },
    deleteAccount: () =>{
        const current = localStorage.getItem('currentUser');
        if(current){
            localStorage.removeItem(current)
            localStorage.removeItem('currentUser');
            alert("Account Deleted.");
            location.reload();
        }
    },

    getCurrentUser: () => localStorage.getItem('currentUser')
 };

//Cart Logic

function Add_To_Cart(productId) {
    //get json formatted cart object or (if not existing ;) ) create one
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products.find(p => p.id === productId);

    //check if product already in cart
    const existingItem = cart.find(item => item.id === productId);

    if(existingItem) {
        existingItem.quantity += 1;
    }   else{
        cart.push({...product, quantity: 1});
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('${product.name} added to cart!');
    updateCartCount();

}

function Remove_from_Cart(productId) {
    let cart =JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);

    //Re-render if on shopping cart page
    if(window.location.pathname.includes('shopping-cart.html')) {
        renderCartPage();
    }
    updateCartCount();
}



//Price Calculations

function Price_Calculations(){
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    const taxRate = 0.20; 
    const taxAmount = subtotal * taxRate;
    const total = subtotal + taxAmount; //Cargo is free ;)

    //Updating HTML elemets 
    document.getElementById('summary-subtotal').innerText = subtotal.toFixed(2) + '£';
    document.getElementById('summary-tax').innerText = taxAmount.toFixed(2) + '£';
    document.getElementById('summary-total').innerText = total.toFixed(2) + '£';

}

// Payment Status

function Payment_Status() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }

    //simulate payment success
    const success = true;

    if(success){
        document.getElementById('payment-message').innerText = "Payment Successful! Processing Order...";
        document.getElementById('payment-message').className = "alert alert-success mt-3";
    

    //empty the cart
    localStorage.removeItem('cart');

    setTimeout(() => {
        window.location.href = "index.html";
    }, 2000);
   }  else{
    document.getElementById('payment-message').innerText = "Payment Failed.";
    document.getElementById('payment-message').className = "alert alert-danger mt-3";
   }

} 


// Search Bar
function Search_Bar(e) {
    e.preventDefault();
    const query = document.getElementById('search-input').ariaValueMax.toLowerCase();

    const product = products.find(p => p.name.toLowerCase().includes(query));

    if(product) {
        window.location.href = "details.html";
    } else{
        alert("Product is not found");
    }
}

// Favorites

function displayFavorite() {

    //Logic to show favorites would go here (similar to renderCart)
    console.log("Displaying favorites...")
}

function addFavorite(productId) {
    let favs = JSON.parse(localStorage.getItem('favorites')) || [];
    if(!favs.includes(productId)) {
        favs.push(productId);
        localStorage.setItem('favorites', JSON.stringify(favs));
        alert("Added to favorites!");
    }
} 

function removeFavorite(productId){
    let favs = JSON.parse(localStorage.getItem('favorites')) || [];
    favs = favs.filter(id => id !== productId);
    localStorage.setItem('favorites', JSON.stringify(favs));
    alert("Removed from favorites!");
}


//Render cart page. Only runs on shopping-cart.html
function renderCartPage() {
    const cartList = document.getElementById('cart-list');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (!cartList) return; // Not on cart page

    cartList.innerHTML = ''; // Clear static HTML

    cart.forEach(item => {
        const html = `
            <li class="py-3 mb-2 border-top list-group-item">
                <div class="row align-items-center">
                    <div class="col-6">
                        <div class="d-flex align-items-center">
                            <img src="${item.img}" style="width: 100px" alt="">
                            <div class="ms-3">
                                <a class="text-decoration-none" href="#">
                                    <h6 class="mb-0">${item.name}</h6>
                                </a>
                                <button class="btn btn-sm btn-outline-danger" onclick="Remove_from_Cart(${item.id})">
                                    <i class="fa-solid fa-trash-can"></i> Remove
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="col-4">
                        <input type="number" class="form-control" value="${item.quantity}" min="1" readonly>
                    </div>
                    <div class="col-2">
                        <span class="fw-bold text-center">${item.price * item.quantity}£</span>
                    </div>
                </div>
            </li>
        `;
        cartList.innerHTML += html;
    });

    Price_Calculations();
}

function updateCartCount() {
    //Optional: Update a badge on the cart icon
}


// initialization

document.addEventListener('DOMContentLoaded', () => {

    //check which page we are on
    if(document.getElementById('cart-list')) {
        renderCartPage();
    }

    //attach search listener
    const searchForm = document.querySelector('form');
    if(searchForm) {
        searchForm.onsubmit = Search_Bar;
        const input = searchForm.querySelector('input');
        if(input) input.id = 'search-input';
    }

    //attach payment listener

    const payBtn = document.getElementById('checkout-btn');
    if(payBtn) {
        payBtn.onclick = Payment_Status;
    }

    const currentUser = localStorage.getItem('currentUser');
    if(currentUser && document.getElementById('user-display')) {
        document.getElementById('user-display').innerText = 'Hello ${currentUser}';
    }

})