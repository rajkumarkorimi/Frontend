function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const storedUser = JSON.parse(sessionStorage.getItem("user"));
    if (!storedUser) {
    message.style.color = "red";
    message.textContent = "⚠️ No user found. Please register first.";
    return;
    }
    if (username === storedUser.username && password === storedUser.password) {
    message.style.color = "green";
    message.textContent = "✅ Login successful! Redirecting...";
    }else {
    message.style.color = "red";
    message.textContent = "❌ Invalid username or password!";
  }
}