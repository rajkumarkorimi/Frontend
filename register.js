function Register() {
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || email === "" || password === "") {
        message.style.color = "red";
        alert("please fill all the details");
        return;
    }
    const user = { username, email, password };
    localStorage.setItem("user", JSON.stringify(user));
    message.style.color = "green";

}