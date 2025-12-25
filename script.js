function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let message = document.getElementById("message");

  if (email === "" || password === "") {
    message.innerText = "Please fill in all fields";
  } else {
    message.innerText = "Login Successful";
  }
}
