
 document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            //заглушка для авторизации, пока что просто перекидывает на меню без проверки данных, но в будущем будет полноценная авторизация с проверкой на сервере
            
            window.location.href = 'menu.html';
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            try {
                const response = await fetch('/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        username,
                        password
                    })
                });

                const data = await response.json();

                if (response.ok) {
                    console.log(data);
                } else {
                    //alert('Ошибка входа');
                }

            } catch (err) {
                console.error(err);
            }
        });