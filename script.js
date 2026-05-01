const FetchUserList= () => {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => { 
        // console.log(data)
        localStorage.setItem('users', JSON.stringify(data));

      sessionStorage.setItem('users', JSON.stringify(data));
        const list = document.getElementById('userList')
        data.forEach(user => {
          const li = document.createElement('li');
          li.textContent = user.username;
          list.appendChild(li);
        });
    })

.catch(error => {
        console.error('Error:', error);

        // ✅ Show error in UI
        document.getElementById('error').textContent =
          "Failed to load users. Please check API URL.";
      });
    }
FetchUserList()

