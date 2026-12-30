const menuButton = document.getElementById('#menu');
const menuList = document.getElementById('#menuList');

if (menuButton){
    menuButton.addEventListener('click', function(){
        menuList.classList.toggle('menuhidden');
    });
}

const shoeButton = document.querySelector("#showShoes");
const shoeList = document.querySelector("#shoeList");

if (shoeButton) {
    shoeButton.addEventListener("click", function() {
        if (shoeList.innerHTML === "") {
            shoeList.innerHTML = `
                <li>Sneakers</li>
                <li>Heels</li>
                <li>Slippers</li>
                <li>Flats</li>
            `;
        }

        shoeList.classList.toggle("hidden");
    });
}




const employeeButton = document.querySelector("#showEmployees");
const employees = document.querySelector("#employees");

if (employeeButton) {
    employeeButton.addEventListener("click", function() {
        if (employees.innerHTML === "") {
            employees.innerHTML = `
                <li>Sarah - Store Manager</li>
                <li>Rachel - Sales Associate</li>
                <li>Emily - Customer Service</li>
                <li>Jessica - Store Assistant</li>
            `;
        }

        employees.classList.toggle("hidden");
    });
}


// Contact form
const form = document.querySelector("#contactForm");

if (form) {
    form.noValidate = true;

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const nameInput = document.querySelector("#name");
        const emailInput = document.querySelector("#email");
        const email = emailInput.value.trim();

        if (nameInput.value.trim() === "") {
            alert("Please enter your name.");
            nameInput.focus();
            return;
        }

        if (email === "") {
            alert("Please enter your email.");
            emailInput.focus();
            return;
        } else if (!email.includes("@")) {
            alert("Your email needs an @ symbol.");
            emailInput.focus();
            return;
        }

        alert("Thank you for contacting Sarah's Shoe Store!");

        form.reset();
    });
}