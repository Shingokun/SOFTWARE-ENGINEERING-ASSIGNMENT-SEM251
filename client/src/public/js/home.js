// Home page functionality
const API_BASE_URL = 'http://localhost:8080';

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkAuthentication();
    
    // Load user info and stats
    loadUserInfo();
    loadQuickStats();
    
    // Handle logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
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

function loadUserInfo() {
    try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        
        // Update user greeting
        const userGreeting = document.getElementById('userGreeting');
        const userAvatar = document.getElementById('userAvatar');
        
        if (user.username) {
            const displayName = user.fullName || user.username;
            userGreeting.textContent = `Xin chào, ${displayName}!`;
            
            // Update avatar with first letter
            const firstLetter = (user.fullName || user.username)[0].toUpperCase();
            userAvatar.innerHTML = firstLetter;
        }
    } catch (error) {
        console.error('Error loading user info:', error);
    }
}

async function loadQuickStats() {
    try {
        // For now, we'll use mock data
        // In the future, these can be loaded from API endpoints
        
        const stats = {
            totalUsers: Math.floor(Math.random() * 50) + 20,
            totalCourses: Math.floor(Math.random() * 20) + 5,
            completedTasks: Math.floor(Math.random() * 15) + 3,
            pendingTasks: Math.floor(Math.random() * 10) + 1
        };
        
        // Animate numbers
        animateNumber('totalUsers', stats.totalUsers);
        animateNumber('totalCourses', stats.totalCourses);
        animateNumber('completedTasks', stats.completedTasks);
        animateNumber('pendingTasks', stats.pendingTasks);
        
    } catch (error) {
        console.error('Error loading quick stats:', error);
    }
}

function animateNumber(elementId, targetNumber) {
    const element = document.getElementById(elementId);
    const duration = 2000; // 2 seconds
    const startTime = Date.now();
    const startNumber = 0;
    
    function updateNumber() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentNumber = Math.floor(startNumber + (targetNumber - startNumber) * easeOutQuart);
        
        element.textContent = currentNumber;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        } else {
            element.textContent = targetNumber;
        }
    }
    
    // Start animation after a small delay
    setTimeout(updateNumber, 500);
}

function logout() {
    // Clear stored authentication data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Redirect to login page
    window.location.href = 'login.html';
}