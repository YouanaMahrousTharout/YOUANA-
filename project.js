document.addEventListener('DOMContentLoaded', async () => {
    await loadPosts();
});

let postsList = [];

async function loadPosts() {
    try {
        const response = await fetch('https://dummyjson.com/posts');
        const data = await response.json();
        postsList = data.posts;
        renderPosts();
    } catch (error) {
        console.error('Error fetching posts:', error);
    }
}

function renderPosts() {
    const container = document.getElementById('postsContainer');
    container.innerHTML = `
        <button onclick="addPost()">Add+</button>
        <table class="styled-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Body</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${postsList.map(post => createRowHTML(post)).join('')}
            </tbody>
        </table>
    `;
}

function createRowHTML(post) {
    return `
        <tr>
            <td>${post.id}</td>
            <td>${post.title}</td>
            <td>${post.body}</td>
            <td>
                <button onclick="editPost(${post.id})">Edit</button>
                <button onclick="deletePost(${post.id})">Delete</button>
            </td>
        </tr>
    `;
}

function editPost(postId) {
    const selectedPost = postsList.find(post => post.id === postId);
    const updatedTitle = prompt('Edit title:', selectedPost.title);
    const updatedBody = prompt('Edit body:', selectedPost.body);

    if (updatedTitle?.trim() && updatedBody?.trim()) {
        selectedPost.title = updatedTitle;
        selectedPost.body = updatedBody;
        renderPosts();
    }
}

function deletePost(postId) {
    if (confirm('Are you sure you want to delete this post?')) {
        postsList = postsList.filter(post => post.id !== postId);
        renderPosts();
    }
}

function addPost() {
    const container = document.getElementById('postsContainer');
    const tableBody = container.querySelector('tbody');
    const newRow = document.createElement('tr');

    newRow.innerHTML = `
        <td>New</td>
        <td><input type="text" id="titleInput" placeholder="Enter title"></td>
        <td><input type="text" id="bodyInput" placeholder="Enter body"></td>
        <td>
            <button onclick="savePost()">Save</button>
            <button onclick="renderPosts()">Cancel</button>
        </td>
    `;

    tableBody.appendChild(newRow);
}

function savePost() {
    const title = document.getElementById('titleInput').value.trim();
    const body = document.getElementById('bodyInput').value.trim();

    if (!title || !body) {
        alert('Title and body cannot be empty!');
        return;
    }

    const newPost = {
        id: postsList.length ? postsList[postsList.length - 1].id + 1 : 1,
        title,
        body
    };

    postsList.push(newPost);
    renderPosts();
}