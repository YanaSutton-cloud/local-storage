console.log("Hello, World");
const formTag = document.querySelector("form");
formTag.onsubmit = handleSubmit;

const savedInfoString = localStorage.getItem("userInfoString");
const savedInfo = JSON.parse(savedInfoString);
const outputTag = document.querySelector("output");
outputTag.innerText = "You're logged in, " + savedInfo.firstname + "!";

async function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const data = {
    username: form.elements.username.value,
    password: form.elements.password.value,
  };
  const dataString = JSON.stringify(data);
  const response = await fetch("https://dummyjson.com/users/auth/login", {
    method: "POST",
    headers: { "Content-Type": "applicatiom/json" },
    body: dataString,
  });
  const result = await response.json();
  const message = result.message;
  const userInfo = result;
  outputTag.innerText = "You're logged in," + userInfo.firstName + "!";

  const userInfoString = JSON.stringify(userInfo);
  localStorage.setItem("userInfoString", userInfoString);
}
