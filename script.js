const form = document.getElementById("Form_");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("fullName").value;
    console.log(nameInput);
    const ageInput = document.getElementById("age").value;
    const Evalute_age = Number(ageInput);

    if (Evalute_age <= 0) {
        console.log(`Your age cannot be zero or less than zero`);
        alert(`Your age cannot be zero or less than zero`);
        return;
    } else if (Evalute_age >= 100) {
        console.log(`you are too old to use this website`);
        alert(`you are too old to use this website`);
        return;
    } else {
        console.log(`Correct Age`);
    }

    const user_age = Evalute_age * 12;

    console.log(ageInput);
    const user = {
        name: nameInput,
        age: user_age,
    };

    localStorage.setItem("user", JSON.stringify(user));

    console.log("User Details saved");
    // form.style.display = 'none'

    display();
});

function display() {
    const getSavedUser = localStorage.getItem("user");

    const convertSavedUser = JSON.parse(getSavedUser);

    const display_div = document.getElementById("diplay_");

    display_div.innerHTML = `
        <h1>Hi ${convertSavedUser.name}</h1>
        <p>Your age in Months : ${convertSavedUser.age}</p>
        <ul></ul>
         `;

    const styleH1 = display_div.querySelector("h1")
    styleH1.style.fontSize = "25px"
  styleH1.style.fontWeight = 'bold'
    function display_quote() {
        const quote_p = display_div.querySelector("ul");
        const quotArr = ["Starve your distractions, feed your focus",
            "Action is the foundational key to all success.",
            "Simplicity is about subtracting the obvious and adding the meaningful.",
            "You don't have to see the whole staircase, just take the first step.",
            "Done is better than perfect."]

        for (let index = 0; index < 5; index++) {
            const randomIndex = Math.floor(Math.random() * quotArr.length);

            const li = document.createElement("li");

            li.textContent = `${index + 1}:${quotArr[randomIndex]} `;
            quote_p.appendChild(li);

        }
    }
    display_quote();


    
   
}

if (localStorage.getItem("user")) {
    display();
}

