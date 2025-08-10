function loginUser(username, password) {
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    localStorage.setItem("loggedInUser", user.username);
    localStorage.setItem("userRole", user.role);
    
    if (user.role === "developer") {
      window.location.href = "developer.html";
    } else {
      window.location.href = "dashboard.html";
    }
  } else {
    alert("Invalid username or password.");
  }
}

function logoutUser() {
  localStorage.removeItem("loggedInUser");
  localStorage.removeItem("userRole");
  window.location.href = "index.html";
}
