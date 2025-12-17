const btn = document.getElementById('btn');
const results = document.getElementById('results');

btn.addEventListener('click', function() {
    fetch('https://randomuser.me/api/?results=5')
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            const users = data.results; 
            results.innerHTML = ''; 
            users.forEach((user) => {
                const div = document.createElement('div');
                div.className = 'user-card';

                div.innerHTML = `
                    <img src="${user.picture.large}" alt="User">
                    <p><strong>Email:</strong><br> ${user.email}</p>
                    <p><strong>Name:</strong><br> ${user.name.first} ${user.name.last}</p>
                    <p><strong>Phone:</strong><br> ${user.phone}</p>
                    <p><strong>City:</strong><br> ${user.location.city}</p>
                `;

                results.appendChild(div);
            });
        })
        .catch((error) => {
            console.error('Помилка:', error);
            alert('Щось пішло не так при завантаженні');
        });
});