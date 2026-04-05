// SCROLL
function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

// FORM VALIDATION
document.getElementById("subscribeForm").addEventListener("submit", function (e) {

    let email = document.getElementById("email");
    let emailError = document.getElementById("emailError");

    let checkbox = document.getElementById("subscribeCheckbox");
    let checkboxError = document.getElementById("checkboxError");

    let successMsg = document.getElementById("successMsg");

    let isValid = true;

    if (!email.value.includes("@") || email.value.length < 5) {
        emailError.style.display = "block";
        email.style.border = "2px solid red";
        isValid = false;
    } else {
        emailError.style.display = "none";
        email.style.border = "1px solid #ccc";
    }

    if (!checkbox.checked) {
        checkboxError.style.display = "block";
        isValid = false;
    } else {
        checkboxError.style.display = "none";
    }

    if (!isValid) {
        e.preventDefault();
    } else {
        e.preventDefault();
        successMsg.innerText = "Uğurla göndərildi ✅";
        successMsg.style.color = "green";

        email.value = "";
        checkbox.checked = false;
    }
});

// LOGIN FUNCTION
function enterSite() {
    let name = document.getElementById("nameInput").value;
    let surname = document.getElementById("surnameInput").value;
    let email = document.getElementById("emailInput").value;
    let password = document.getElementById("passwordInput").value;

    if (name && surname && email && password) {
        localStorage.setItem("user", "logged");
        document.getElementById("loginScreen").style.display = "none";
    } else {
        alert("Bütün xanaları doldur!");
    }
}

// PAGE LOAD CHECK
window.onload = function() {
    if (localStorage.getItem("user") === "logged") {
        document.getElementById("loginScreen").style.display = "none";
    }
};

