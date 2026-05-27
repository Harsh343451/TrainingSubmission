// Q21 — loadUsers(): fetch GET /api/users and render into the DOM
// ----------------------------------------------------------------

async function loadUsers() {
    try {
        const response = await fetch('/api/users');

      
        if (!response.ok) {
            throw new Error(`Server error: ${response.status} ${response.statusText}`);
        }

        const users = await response.json();   

        const list = document.getElementById('user-list');
        list.innerHTML = '';  

      
        users.forEach(user => {
            const li = document.createElement('li');
            li.textContent = user.name;
            list.appendChild(li);
        });

    } catch (error) {
       
        const errorPara = document.getElementById('error');
        errorPara.textContent = `Failed to load users: ${error.message}`;
    }
}


loadUsers();
