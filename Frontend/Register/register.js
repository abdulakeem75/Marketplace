
async function register_user() {
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const phone = document.getElementById("phone").value;

    try {
        const response = await fetch("http://127.0.0.1:8000/users/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password, phone })
        });
        const data = await response.json();
        
       if (response.ok){
            window.location.href = "http://127.0.0.1:5500/Frontend/login/login.html"
        } else  { 
            document.getElementById("error-msg").textContent = data.detail;
        } 
        return data;
    } catch (error) {
        console.error(error);
    }
}
const form = document.getElementById("form")

form.onsubmit = async event =>{
    event.preventDefault(); 
    await register_user();
}

function goToLogin() {
    window.location.href = "http://127.0.0.1:5500/Frontend/login/login.html";
}

