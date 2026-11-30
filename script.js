// ONE code for all clicks for the whole site
document.addEventListener("click", function (e) {
  let user = localStorage.getItem("nearNowUser");
  if (user) {
    return; // Person don signup already, allow everything
  }

  // If person never signup, check if wetin e tap na clickable thing
  let clicked = e.target.closest(
    "button, a, .card, .food-card, .listing, [data-order]",
  );

  if (clicked) {
    e.preventDefault(); // Stop the click
    window.location.href = "signup.html"; // Carry am go signup
  }
});


function createAccount() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (name == "" || phone == "" || email == "" || password == "") {
    alert("Mbok, fill all the boxes first");
    return;
  }

  // Save the person name for phone, so site go know say e don signup
  localStorage.setItem("nearNowUser", name);

  let welcomeBox = document.getElementById("welcome");
  welcomeBox.style.display = "block";
  welcomeBox.innerHTML =
    "Welcome, " + name + "! 🎉 <br> We dey carry you go site...";

  setTimeout(function () {
    window.location.href = "index.html";
  }, 2000);
}
