document.addEventListener('DOMContentLoaded', () => {
    console.log("Dashboard initialized");

    // Sample data loading simulation
    const statsElements = document.querySelectorAll('.stat-card h3');
    statsElements.forEach(el => {
        const target = parseInt(el.innerText);
        let current = 0;
        const interval = setInterval(() => {
            if (current >= target) {
                clearInterval(interval);
                el.innerText = target;
            } else {
                current++;
                el.innerText = current;
            }
        }, 50);
    });

    // Add interactivity to apply buttons
    const applyButtons = document.querySelectorAll('.btn-apply');
    applyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.internship-card');
            const title = card.querySelector('h2').innerText;
            const company = card.querySelector('.comp-info h4').innerText;
            
            alert(`Opening application details for ${title} at ${company}...`);
        });
    });

    // Handle logout link
    const logoutBtn = document.querySelector('.logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            console.log("Logging out...");
            // Clear local storage / session here
        });
    }
});
