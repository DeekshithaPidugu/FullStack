// Details Form Validation
document.getElementById("detailsForm").addEventListener("submit", function(event) {
    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let dob = document.getElementById("dob").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value.trim();

    // 1. First name check
    if (firstName.length < 2) {
        alert("First name must be at least 2 characters!");
        event.preventDefault();
        return;
    }

    // 2. Last name check
    if (lastName.length < 2) {
        alert("Last name must be at least 2 characters!");
        event.preventDefault();
        return;
    }

    // 3. Date of birth check
    if (!dob) {
        alert("Please select your date of birth!");
        event.preventDefault();
        return;
    }

    // 4. Phone number validation (exactly 10 digits)
    let phonePattern = /^\d{10}$/;
    if (!phone.match(phonePattern)) {
        alert("Phone number must be exactly 10 digits!");
        event.preventDefault();
        return;
    }

    // 5. Address validation
    if (address.length < 5) {
        alert("Please enter a valid address (min 5 characters).");
        event.preventDefault();
    }
});