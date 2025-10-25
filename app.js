function updateTime() {
  const timeElement = document.getElementById("currentTime");
  if (timeElement) {
    timeElement.textContent = Date.now();
  }
}

updateTime();

setInterval(updateTime, 1000);

const form = document.querySelector(".form");
const fullnameInput = document.querySelector("#fullname");
const emailInput = document.querySelector("#email");
const subjectInput = document.querySelector("#subject");
const textareaInput = document.querySelector("#message");

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  checkInputs();
});

function checkInputs() {
  const fullname = fullnameInput.value.trim();
  const email = emailInput.value.trim();
  const subject = subjectInput.value.trim();
  const textarea = textareaInput.value.trim();
  if (!fullname) {
    setError(fullnameInput, "Fullname is required");
  } else {
    setSuccess(fullnameInput);
  }
  if (!email) {
    setError(emailInput, "Email is Required");
  } else if (!emailRegex.test(email)) {
    setError(emailInput, "Provide a valid Email");
  } else {
    setSuccess(emailInput);
  }

  if (!subject) {
    setError(subjectInput, "Please fill this field");
  } else {
    setSuccess(subjectInput);
  }

  if (!textarea) {
    setError(textareaInput, "Please fill this field");
  } else {
    setSuccess(textareaInput);
  }
}

function setError(input, errorMessage) {
  const formControl = input.parentElement;
  formControl.className = "form-control error";
  const small = formControl.querySelector("small");
  small.textContent = errorMessage;
}
