// ✅ Wishlist Feature
let wishlist = [];

function addToWishlist(item) {
  if (!wishlist.includes(item)) {
    wishlist.push(item);
    updateWishlist();
    alert(item + " added to your wishlist!");
  } else {
    alert(item + " is already in your wishlist!");
  }
}

function updateWishlist() {
  const list = document.getElementById("wishlistItems");
  list.innerHTML = "";
  wishlist.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

// ✅ Login Validation
function validateLogin() {
  const email = document.getElementById("loginEmail").value;
  const pass = document.getElementById("loginPassword").value;
  if (!email.includes("@") || pass.length < 6) {
    alert("Please enter a valid email and password (min 6 characters).");
    return false;
  }
  alert("Login successful! Welcome back to ShopEase.");
  return true;
}

// ✅ Register Validation
function validateRegister() {
  const pass = document.getElementById("regPassword").value;
  const confirm = document.getElementById("confirmPassword").value;
  if (pass.length < 6) {
    alert("Password must be at least 6 characters long.");
    return false;
  }
  if (pass !== confirm) {
    alert("Passwords do not match.");
    return false;
  }
  alert("Registration successful! You can now log in.");
  return true;
}

// ✅ Contact Validation
function validateContact() {
  alert("Thank you for contacting ShopEase! Our team will get back to you soon.");
  return true;
}