document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username')?.value;
    const password = document.getElementById('password')?.value;

    console.log("Login attempt:", { username });

    // For now, redirect to dashboard as a mock
    // In real app, we would fetch /api/auth/signin
    
    // Simulate a loading state on button
    const btn = e.target.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
    btn.disabled = true;

    setTimeout(() => {
        window.location.href = "/pages/dashboard.html";
    }, 1500);
});
