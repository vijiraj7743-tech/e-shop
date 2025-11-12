document.getElementById('registerForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('regName').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const password = document.getElementById('regPassword').value.trim();

            if (name === '' || email === '' || password === '') {
                alert('All fields are required!');
                return;
            }
            if (password.length < 6) {
                alert('Password should be at least 6 characters');
                return;
            }
            alert(`Registration successful!\nName: ${name}\nEmail: ${email}`);
            this.reset();
        });

        // Login Form Validation
        document.getElementById('loginForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();

            if (email === '' || password === '') {
                alert('All fields are required!');
                return;
            }
            alert(`Login successful!\nEmail: ${email}`);
            this.reset();
        });