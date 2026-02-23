function setCookie(name, value, days) {
  let expires = "";
  if (days) {
    let date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + value + expires + "; path=/";
}

function getCookie(name) {
  let cookies = document.cookie.split(";");
  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.startsWith(name + "=")) {
      return cookie.substring(name.length + 1);
    }
  }
  return null;
}

function login() {
  const username = document.getElementById("username").value;
  if (username) {
    setCookie("user", username, 7);
    showWelcome(username);
  }
}

function logout() {
  setCookie("user", "", -1);
  document.getElementById("welcomeMsg").innerText = "";
}

function showWelcome(name) {
  document.getElementById("welcomeMsg").innerText =
    "Welcome, " + name + " 👋";
}


const savedUser = getCookie("user");
if (savedUser) {
  showWelcome(savedUser);
}


function toggleMode() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("mode", "dark");
  } else {
    localStorage.setItem("mode", "light");
  }
}

// Apply saved mode on page load
if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark");
}



let visits = sessionStorage.getItem("visits");

if (!visits) {
  visits = 1;
} else {
  visits = Number(visits) + 1;
}

sessionStorage.setItem("visits", visits);

document.getElementById("visitCounter").innerText =
  "You visited this page " + visits + " times";