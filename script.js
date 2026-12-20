console.log("Starting My project...");

const subBtn = document.querySelector("button");

const nmaeInput = document.querySelector("#name");

const restbtn = document.querySelector("#btn");

//loopContent

const loopContentDiv = document.querySelector("#loopContent");

const greetingDiv = document.querySelector("#greeting");

//ageLogic div
const ageLogic = document.querySelector("#ageLogic");

// //getting and storing user[s name]
// nmaeInput.addEventListener("input", () => {
//   localStorage.setItem("name", nmaeInput.value);
//   console.log(nmaeInput.value);
// });

// //getting and storing user's age
// const Dob = document.querySelector("#DoB");
// Dob.addEventListener("input", () => {
//   const birthYear = new Date(Dob.value).getFullYear();
//   const today = new Date().getFullYear();

//   let age = today - birthYear;
//   let ageInMonth = (age) => {
//     return age * 12;
//   };
//   console.log(ageInMonth(age));

//   localStorage.setItem("age", ageInMonth(age));
// });
// // get the age from localStorage
// let actualAge = localStorage.getItem("age");
// // age evaluation logic
// function ageEvaluationLogic() {
//   if (actualAge >= 216) {
//     ageLogic.textContent = "You are mature and can access adult content";
//   } else if (actualAge < 216 && actualAge >= 60) {
//     ageLogic.textContent = "You are too young to access adult content";
//   } else {
//     ageLogic.textContent = "Please put valid age";
//   }
// }

// function loopQaute() {
//   let quote = "Take time To improve , but don't waste time to prove";

//   return quote;
// }

// //display btn

// function displayResult() {
//   const formSec = document.querySelector("#form-section");
//   formSec.style.display = "none";
//   const resultSec = document.querySelector("#result");
//   resultSec.style.display = "block";
//   ageEvaluationLogic();
//   for (let i = 1; i >= 5; i++) {
//      loopQaute()
//   }
 
// }

// //get name from local storage
// const jina = localStorage.getItem("name");

// //greetingFunction

// function greeting(jina) {
//   return `Hello ${jina}`;
// }
// greetingDiv.textContent = greeting(jina);

// //reset btn

// function resetbtn() {
//   const formSec = document.querySelector("#form-section");
//   formSec.style.display = "block";
//   const resultSec = document.querySelector("#result");
//   resultSec.style.display = "none";
// }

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

