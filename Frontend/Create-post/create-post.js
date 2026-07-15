const form = document.getElementById("form");
 const token = localStorage.getItem("token");
if (!token) {
    window.location.href = "https://cheery-syrniki-7a1881.netlify.app/login/login.html";
}


async function createPost() {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const price = document.getElementById("price").value;
    const category = document.getElementById("category").value;
    const image = document.getElementById("image").files[0]

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("image", image)  ; 
   

    try {
        const response = await fetch("https://marketplace-1-irqt.onrender.com/posts/" ,{
            method: "POST",
            headers:{"Authorization": `Bearer ${token}`},
            body: formData
        });
        const data = await response.json();

        if (response.ok){
            window.location.href = "https://cheery-syrniki-7a1881.netlify.app/homepage/index.html";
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
    window.location.href = "https://cheery-syrniki-7a1881.netlify.app/homepage/index.html";
}
