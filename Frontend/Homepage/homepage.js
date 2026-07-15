const container = document.getElementById('post-container');
const token = localStorage.getItem("token");
if (token){
    document.getElementById("auth-buttons").style.display="none";
    document.getElementById("user-button").style.display="block";
} else{
    document.getElementById("user-button").style.display= "none";
}


async function fetchPosts(){

    const search_content= document.getElementById('search-text').value;
    const category_filter = document.getElementById('categoryFilter').value;

    
        console.log('🔍 Search term:', search_content);
        console.log('📂 Category:', category_filter);

    let response ;
   try{

         container.innerHTML = '<p>Loading...</p>';

        if(search_content){
           
         response = await fetch(`https://marketplace-1-irqt.onrender.com/posts/?q=${search_content}`,{
            method: "GET",
            headers:{"content-type":"application/json"}
        });
    } else if (category_filter && category_filter !== 'All Categories'){
           
          response = await fetch(`https://marketplace-1-irqt.onrender.com/posts/?category=${category_filter}`,{
            method: "GET",
            headers:{"content-type":"application/json"}
        });
    } else {
         response = await fetch("https://marketplace-1-irqt.onrender.com/posts/",{
            method: "GET",
            headers:{"content-type":"application/json"},
        });
    }

    const posts = await response.json()
    if(response.ok){
        displayData(posts);
        console.log(posts)
    }

   }catch(error){
      console.error(error);
      container.innerHTML = `<p>Failed to load posts</p>`;
   }
}

function displayData(posts) {

    container.innerHTML = '';

    if (posts.length === 0) {
        container.innerHTML = '<p>No posts found.</p>';
        return;
    }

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
                    <strong>Seller:</strong> <button onclick="window.location.href='https://cheery-syrniki-7a1881.netlify.app/profile/profile.html?user_id=' + encodeURIComponent('${post.creator.id}')">${post.creator?.username || 'Unknown'}</button>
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
        container.innerHTML += postCard;
    });
}

document.addEventListener("DOMContentLoaded",fetchPosts)

document.getElementById("search-button").addEventListener("click", function(e){
    e.preventDefault();
    fetchPosts();
})
document.getElementById("search-text").addEventListener("keypress", function(event){
    if (event.key === "Enter"){
        event.preventDefault();
        fetchPosts();
    }
})

document.getElementById("categoryFilter").addEventListener("change", fetchPosts);