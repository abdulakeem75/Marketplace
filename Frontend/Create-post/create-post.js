const form = document.getElementById("form");



async function createPost() {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const price = document.getElementById("price").value;
    const category = document.getElementById("category").value;
    const token = localStorage.getItem("token");
   

    try {
        const response = await fetch("http://127.0.0.1:8000/posts/" ,{
            method: "POST",
            headers:{"content-type":"application/json",  "Authorization": `Bearer ${token}`},
            body: JSON.stringify({title, description, price, category})
        });
        const data = await response.json();

        if (response.ok){
            window.location.href = "http://127.0.0.1:5500/Frontend/Homepage/homepage.html";
        } else{
            document.getElementById("error-msg").textContent = data.detail;
        };
        return data;
    }catch(error){
        console.error(error)
    };
}

form.onsubmit =  async event =>{
    event.preventDefault(); 
    await createPost();
}

function goToHomepage() {
    window.location.href = "http://127.0.0.1:5500/Frontend/Homepage/homepage.html";
}
