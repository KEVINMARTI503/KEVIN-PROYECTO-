function login(event) {
  event.preventDefault();
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  const error = document.getElementById("error-msg");

  if (user === "admin" && pass === "1234") {
    window.location.href = "index.html";
  } else {
    error.textContent = "Usuario o contraseña incorrectos.";
    error.style.color = "red";
  }
}