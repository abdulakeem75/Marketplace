async function login_user() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try{
       
        const response = await fetch("http://127.0.0.1:8000/users/login",{
            method:"POST",
            headers:{ "content-type":"application/json"},
            body: JSON.stringify({email, password})
        })
        const data = await response.json()

        if (response.ok){
            localStorage.setItem("token", data.access_token)
            window.location.href = "http://127.0.0.1:5500/Frontend/Homepage/Homepage.html"
        }else{
            document.getElementById("error-msg").textContent = data.detail;
        }
       
        return data

    }catch(error){
        console.error(error);
    }

}


const form = document.getElementById("form")
form.onsubmit = async event =>{
    event.preventDefault()
    await login_user()
}

function goToRegister(){
    window.location.href = "http://127.0.0.1:5500/Frontend/Register/register.html"
}