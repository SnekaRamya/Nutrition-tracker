function showSection(sectionId) {
    let sections = document.getElementsByClassName("section");

    for (let i = 0; i < sections.length; i++) {
        sections[i].style.display = "none";
    }

    document.getElementById(sectionId).style.display = "block";
}

window.onload = function () {
    showSection("home");
};
function registerUser() {
    var name = document.querySelector('input[type="text"]').value;
    var email = document.querySelector('input[type="email"]').value;
    var password = document.querySelector('input[type="password"]').value;

    if (name == "" || email == "" || password == "") {
        alert("All fields are required");
    } else {
        alert("Registration Successful ✅");
    }
}

 
        function sendEmail() {
            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                document.getElementById("result").innerHTML = "❌ Please fill all fields!";
                return;
            }

            
            let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!email.match(emailPattern)) {
                document.getElementById("result").innerHTML = "❌ Enter a valid email!";
                return;
            }

           
            let mailtoLink = `mailto:yourmail@example.com?subject=Contact from ${name}&body=Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;

            
            window.location.href = mailtoLink;

           
            document.getElementById("result").innerHTML = `✅ Your message is ready to send via email!`;

         
            document.getElementById("name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("message").value = "";
        }


    function calculate() {

    let foodValue = document.getElementById("food").value;

    if (foodValue === "") {
        document.getElementById("result").innerHTML = "❌ Please select a food item!";
        return;
    }

    let selected = foodValue.split(",");

    let foodName = selected[0];
    let cal100 = parseFloat(selected[1]);
    let carbs100 = parseFloat(selected[2]);
    let protein100 = parseFloat(selected[3]);
    let fat100 = parseFloat(selected[4]);
    let fiber100 = parseFloat(selected[5]);

    let qty = parseFloat(document.getElementById("qty").value);

    if (isNaN(qty) || qty <= 0) {
        document.getElementById("result").innerHTML = "❌ Enter a valid quantity!";
        return;
    }

    let calTotal = (cal100 * qty) / 100;
    let carbsTotal = (carbs100 * qty) / 100;
    let proteinTotal = (protein100 * qty) / 100;
    let fatTotal = (fat100 * qty) / 100;
    let fiberTotal = (fiber100 * qty) / 100;

    document.getElementById("result").innerHTML =
        `<b>${qty}g of ${foodName}</b><br>` +
        `Calories: ${calTotal.toFixed(2)} kcal<br>` +
        `Carbohydrates: ${carbsTotal.toFixed(2)} g<br>` +
        `Protein: ${proteinTotal.toFixed(2)} g<br>` +
        `Fat: ${fatTotal.toFixed(2)} g<br>` +
        `Fiber: ${fiberTotal.toFixed(2)} g`;
}
