let number = document.getElementById("number");
let pin = document.getElementById("pin");
let loginBtn = document.getElementById("loginBtn");
let errorAlert = document.getElementById("errorAlert");
let successAlert = document.getElementById("successAlert");
let loginScreen = document.getElementById("loginScreen");
let wcScreen = document.getElementById("wcScreen");


loginBtn.addEventListener("click", () => {
  if (number.value == "1234" && pin.value == "1234") {
    successAlert.style.display = "block";
    loginScreen.style.display = "none";
    wcScreen.style.display = "block";
  } else if (number.value == "" || pin.value == "") {
    errorAlert.style.display = "block";
  } else {
    errorAlert.style.display = "block";
  }
});
