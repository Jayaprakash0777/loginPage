function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('message');

  // Simple validation
  if (!username || !password) {
    message.textContent = 'Please enter both fields.';
    message.className = 'error';
    return;
  }

  // Hardcoded credentials
  const validUser = 'admin';
  const validPass = '12345';

  if (username === validUser && password === validPass) {
    message.textContent = 'Login successful!';
    message.className = 'success';
    setTimeout(() => {
      alert('Welcome, ' + username + '!');
      // Optional redirect
      // window.location.href = "dashboard.html";
    }, 500);
  } else {
    message.textContent = 'Invalid username or password.';
    message.className = 'error';
  }
}
