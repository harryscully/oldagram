const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const postsEl = document.querySelector("#posts")
let postsHTML = ""

for (let i = 0; i < posts.length; i++) {
    const post = posts[i]

    postsHTML += `<section class="user-post">
                <div class="post-header">
                    <img class="round" src="${post.avatar}" alt="${post.name} avatar">
                    <div class="post-header-text">
                        <p class="name">${post.name}</p>
                        <p class="location">${post.location}</p>
                    </div>
                </div>

                <img class="post-img" src="${post.post}" alt="Self portrait of ${post.name}">
                
                <div class="post-details">
                    <div class="icons-container">
                        <img src="images/icon-heart.png" alt="Heart icon" class="icon">
                        <img src="images/icon-comment.png" alt="Comment icon in the shape of a speech bubble" class="icon">
                        <img src="images/icon-dm.png" alt="Direct message icon in the shape of a paper airplane" class="icon">
                    </div>

                    <p class="likes-no">${post.likes} likes</p>
                    <p class="caption">
                        <span class="username">${post.username}</span> 
                        ${post.comment}</p>
                </div>
            </section>`
}

postsEl.innerHTML = postsHTML

const postImgEl = document.querySelectorAll(".post-img")
const likesEl = document.querySelectorAll(".likes-no")

postImgEl.forEach((el,idx) => {
    el.addEventListener("dblclick", () => {
        posts[idx].likes += 1
        likesEl[idx].textContent = `${posts[idx].likes} likes`
    })
})
