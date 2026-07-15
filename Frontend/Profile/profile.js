document.getElementById("form").style.display = "none";
document.getElementById("container").style.display = "block";
const token = localStorage.getItem("token");
if (!token) {
    window.location.href = "https://cheery-syrniki-7a1881.netlify.app/login/login.html";
}
function openForm(){
    document.getElementById("form").style.display = "block";
    document.getElementById("container").style.display = "none";
}

async function updateUserInfo (){
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("password").value;
  
    try{
        const response = await fetch("https://marketplace-1-irqt.onrender.com/users/update", {
            method: "PUT",
            headers:{"content-type":"application/json",  "Authorization": `Bearer ${token}`},
            body: JSON.stringify({phone, password})
        });
        const data = await response.json();
       if (response.ok){
            location.reload();
        }else{
            document.getElementById("error-msg").textContent = data.detail;
        }
        return data;

    }catch(error){
       console.error(error)
    };
}



async function getUser() {
    let response ;
    const userInfoContainer = document.getElementById("user-info")
    const urlParams = new URLSearchParams(window.location.search);
    const user_id = urlParams.get('user_id');
   

    try{
        if (user_id){
            console.log(user_id)
            response = await fetch(`https://marketplace-1-irqt.onrender.com/users/id_user?user_id=${user_id}`,{
                method: "GET",
                headers: {"content-type":"application/json",  "Authorization": `Bearer ${token}`},
            })
            document.getElementById("edit-profile").style.display = "none";
            document.getElementById("post").parentElement.style.display = "none"
            

        }else{
            response = await fetch("https://marketplace-1-irqt.onrender.com/users/me",{
                method: "GET",
                headers: {"content-type":"application/json",  "Authorization": `Bearer ${token}`},
            })
        }
        
        const data = await response.json()
        if(response.ok){

            userInfoContainer.innerHTML = '';

            const userCard = `
                <div class="post-card" style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">
                    <h3>${data.username}</h3>
                    <p>${data.phone}</p>
                    <p>${data.email}</p>
                </div>
                `;
            userInfoContainer.innerHTML += userCard;
        }

    }catch(error){
        console.error(error)
    }
    
}

async function getUserPosts() {
    let response ; 
    const userPostContainer = document.getElementById("user-posts");
    const urlParams = new URLSearchParams(window.location.search);
    const user_id = urlParams.get('user_id');

    try{
        if (user_id){
            console.log(user_id)
            response = await fetch(`https://marketplace-1-irqt.onrender.com/posts/user_post?user_id=${user_id}`,{
                method: "GET",
                headers: {"content-type":"application/json",  "Authorization": `Bearer ${token}`},
            })
        }else{
            response = await fetch("https://marketplace-1-irqt.onrender.com/posts/mine",{
                method: "GET",
                headers: {"content-type":"application/json",  "Authorization": `Bearer ${token}`},
            })
        }
       
        const posts = await response.json()
        if(response.ok){
            if (posts.length === 0) {
                userPostContainer.innerHTML = '<p>create your first post</p>';
                return;
            }
            userPostContainer.innerHTML = '<div class="posts-grid"></div>';
            const grid = userPostContainer.querySelector('.posts-grid');
            posts.forEach(post => {
                const postCard = `
                    <div class="post-card" style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;"> 
                        ${post.image_url ? `<img src="${post.image_url}" style="width:100%; max-height:200px; object-fit:cover;">` : ''} 
                        <h3>${post.title}</h3>
                        <p>${post.description}</p>
                        <div style="margin: 10px 0;">
                            <strong>Price:</strong> $${post.price || 'N/A'}
                        </div>

                        <div style="margin: 5px 0;">
                            <strong>Category:</strong> ${post.category || 'Uncategorized'}
                        </div>
                        <div style="margin: 5px 0;">
                            <strong>Seller:</strong> <button>${post.creator?.username || 'Unknown'}</button>
                        </div>
                        <div style="margin: 5px 0;">
                            <strong>Contact:</strong> ${post.creator?.phone || 'No phone available'}
                        </div>
                        <div style="margin: 5px 0;">
                            <strong>Email:</strong> ${post.creator?.email || 'No email available'}
                        </div>
                        <div style="margin-top: 10px; font-size: 12px; color: #666;">
                            Posted: ${new Date(post.created_at).toLocaleDateString() || 'Recently'}
                        </div>

                    </div>
                `;
                grid.innerHTML += postCard;
            })
        
      
              
        }
    }catch(error){
        console.error(error)
    }
}


document.addEventListener("DOMContentLoaded",getUser)
document.addEventListener("DOMContentLoaded",getUserPosts)



