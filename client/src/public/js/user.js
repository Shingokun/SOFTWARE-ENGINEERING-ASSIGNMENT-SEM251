// User page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkAuthentication();
    
    // You can add user management functionality here
    loadUserData();
});

function checkAuthentication() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    // If no authentication info, redirect to login
    if (!token && !user) {
        window.location.href = 'login.html';
        return;
    }
}

async function loadUserData() {
    // You can implement user data loading from API here
    try {
        const token = localStorage.getItem('token');
        if (!token) return;
        
        // Example API call
        // const response = await fetch('http://localhost:8080/api/users', {
        //     headers: {
        //         'Authorization': `Bearer ${token}`,
        //         'Content-Type': 'application/json'
        //     }
        // });
        // 
        // if (response.ok) {
        //     const users = await response.json();
        //     displayUsers(users);
        // }
        
        console.log('User page loaded');
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

function displayUsers(users) {
    // Implement user display logic here
    console.log('Users:', users);
}