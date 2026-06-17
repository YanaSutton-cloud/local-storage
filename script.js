const outputTag = document.querySelector("output");
const formTag = document.querySelector("form");
formTag.onsubmit = handleSubmit;

const savedInfoString = localStorage.getItem("userInfoString");
const savedInfo = JSON.parse(savedInfoString);
const message = savedInfo.message;
const isInvalid = message === "Invalid credentials";
if (isInvalid) {
  outputTag.innerText = "";
} else {
  outputTag.innerText = "You're logged in, " + savedInfo.firstname + "!";
}

async function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const data = {
    username: form.elements.username.value,
    password: form.elements.password.value,
  };
  const dataString = JSON.stringify(data);
  const response = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: dataString,
  });
  const result = await response.json();
  const message = result.message;
  const userInfo = result;

  const isInvalid = message === "Invalid credentials";

  if (isInvalid) {
    outputTag.innerText = "Your username or password is invalid.";
    const messageObject = result;
    const messageObjectString = JSON.stringify(messageObject);
    localStorage.setItem("userInfoString", messageObjectString);
  } else {
    outputTag.innerText = "You're logged in, " + userInfo.firstName;
    const userInfoString = JSON.stringify(userInfo);
    localStorage.setItem("userInfoString", userInfoString);
    form.reset();
  }
}
