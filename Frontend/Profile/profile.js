document.getElementById("form").style.display = "none";
document.getElementById("container").style.display = "block";
const token = localStorage.getItem("token");


async function getUser() {
    const userInfoContainer = document.getElementById("user-info")

    try{
        const response = await fetch("http://127.0.0.1:8000/users/me",{
            method: "GET",
            headers: {"content-type":"application/json",  "Authorization": `Bearer ${token}`},
        })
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
    const userPostContainer = document.getElementById("user-posts")

    try{
        const response = await fetch("http://127.0.0.1:8000/posts/mine",{
            method: "GET",
            headers: {"content-type":"application/json",  "Authorization": `Bearer ${token}`},
        })
        const posts = await response.json()
        if(response.ok){
            if (posts.length === 0) {
                userPostContainer.innerHTML = '<p>create your first post</p>';
                return;
            }
            posts.forEach(post => {
                const postCard = `
                    <div class="post-card" style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">  
                        <h3>${post.title}</h3>
                        <p>${post.description}</p>
                        <div style="margin: 10px 0;">
                            <strong>Price:</strong> $${post.price || 'N/A'}
                        </div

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
                userPostContainer.innerHTML += postCard;
            })
        
      
              
        }
    }catch(error){
        console.error(error)
    }
}


document.addEventListener("DOMContentLoaded",getUser)
document.addEventListener("DOMContentLoaded",getUserPosts)


function openForm(){
    document.getElementById("form").style.display = "block";
    document.getElementById("container").style.display = "none";
}

async function updateUserInfo (){
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("password").value;
  
    try{
        const response = await fetch("http://127.0.0.1:8000/users/update", {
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

