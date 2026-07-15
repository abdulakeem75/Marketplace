
async function register_user() {
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const phone = document.getElementById("phone").value;

    try {
        const response = await fetch("https://marketplace-1-irqt.onrender.com/users/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password, phone })
        });
        const data = await response.json();
        
       if (response.ok){
            window.location.href = "https://cheery-syrniki-7a1881.netlify.app/login/login.html"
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
    window.location.href = "https://cheery-syrniki-7a1881.netlify.app/login/login.html";
}

