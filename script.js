// Task 1: Prevent Form Submission
// const form = document.getElementById("myForm");

// form.addEventListener("submit", function (e) {
//     e.preventDefault();
//     alert("Form Submitted Successfully");
// });

// Task 2: Required Field Validation
// const form = document.getElementById("myForm");
// const nameInput = document.getElementById("userName");

// form.addEventListener("submit", function (e) {
//     e.preventDefault();

//     if (nameInput.value.trim() === "") {
//         alert("Name is required");
//     } else {
//         alert("Form Submitted Successfully");
//     }
// });

// Task 3: Email Validation

// const form = document.getElementById("myForm");
// const nameInput = document.getElementById("userName");
// const emailInput = document.getElementById("emailInput");

// form.addEventListener("submit", function (e) {
//   e.preventDefault();

//   if (nameInput.value.trim()  === "") {
//     alert("Name is required");
//   } else if (!emailInput.value.includes("@") && emailInput.value.trim() === '') {
//     alert("Invalid Email");
//   } else {
//     alert("Form Submitted Successfully");
//   }
// });

// const form = document.getElementById("myForm");
// const nameInput = document.getElementById("userName");
// const emailInput = document.getElementById("userEmail");
// const passwordInput = document.getElementById("userPassword");

// form.addEventListener("submit", function (e) {
//     e.preventDefault();

//     // Name validation
//     if (nameInput.value.trim() === "") {
//         alert("Name is required");
//         return;
//     }

//     // Email validation
//     if (!emailInput.value.includes("@")) {
//         alert("Invalid Email");
//         return;
//     }

//     // Password length check
//     if (passwordInput.value.length < 6) {
//         alert("Password must be at least 6 characters");
//         return;
//     }

//     // If all validations pass
//     alert("Form Submitted Successfully");
// });

// Task 5: Show Error Message in DOM

const form = document.getElementById("myForm");
const nameInput = document.getElementById("userName");
const emailInput = document.getElementById("userEmail");
const passwordInput = document.getElementById("userPassword");
const errorMsg = document.getElementById("errorMsg");
const nameInputerror = document.getElementById("nameInputerror");
const emailInputerror = document.getElementById("emailInputerror");
const passwordInputerror = document.getElementById("passwordInputerror");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  nameInputerror.innerText = "";
  emailInputerror.innerText = "";
  passwordInputerror.innerText = "";

  if (nameInput.value.trim() === "") {
    nameInputerror.innerText = "Name is required";
  } else if (emailInput.value.trim() === "") {
    emailInputerror.innerText = "Email is required";
  } else if (!emailInput.value.includes("@")) {
    emailInputerror.innerText = "invalid Email";
  } else if (passwordInput.value.length < 6) {
    passwordInputerror.innerText = "Password must be at least 6 characters";
  } else {
    succes.innerText = "Form Submitted Successfully";
}
});
