// User page functionality
const API_BASE_URL = 'http://localhost:8080';

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkAuthentication();
    
    // Load user data
    loadUserProfile();
    loadUserCourses();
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

async function loadUserProfile() {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || !user.username) {
            console.error('No user data found');
            return;
        }

        // Fetch detailed profile from DATACORE
        const response = await fetch(`${API_BASE_URL}/api/profile/${user.username}`);
        
        if (response.ok) {
            const data = await response.json();
            displayUserProfile(data.data);
        } else {
            console.error('Failed to fetch user profile');
            // Fall back to localStorage data
            displayUserProfile(user);
        }
    } catch (error) {
        console.error('Error loading user profile:', error);
        // Fall back to localStorage data
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        displayUserProfile(user);
    }
}

function displayUserProfile(userProfile) {
    // Update profile information
    document.getElementById('userName').textContent = userProfile.fullName || userProfile.username || 'Unknown User';
    document.getElementById('userStudentId').textContent = userProfile.studentId || 'N/A';
    document.getElementById('userEmail').textContent = userProfile.email || 'N/A';
    document.getElementById('userDepartment').textContent = userProfile.department || 'N/A';
    document.getElementById('userPhone').textContent = userProfile.phone || 'N/A';
    
    // Update role badge
    const roleElement = document.getElementById('userRole');
    const role = userProfile.role || 'unknown';
    roleElement.textContent = getRoleDisplayName(role);
    roleElement.className = `role-badge role-${role}`;
    
    // Update avatar with first letter of name
    const avatarElement = document.getElementById('userAvatar');
    const firstLetter = (userProfile.fullName || userProfile.username || 'U')[0].toUpperCase();
    avatarElement.innerHTML = firstLetter;
    
    // Update courses title based on role
    const coursesTitle = document.getElementById('coursesTitle');
    if (role === 'tutor') {
        coursesTitle.innerHTML = '<i class="fas fa-chalkboard-teacher"></i> Khóa học giảng dạy';
    } else if (role === 'student') {
        coursesTitle.innerHTML = '<i class="fas fa-book-reader"></i> Khóa học đã đăng ký';
    } else {
        coursesTitle.innerHTML = '<i class="fas fa-cogs"></i> Quản lý hệ thống';
    }
}

async function loadUserCourses() {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || !user.username) return;

        const response = await fetch(`${API_BASE_URL}/api/courses/${user.username}?role=${user.role}`);
        
        if (response.ok) {
            const data = await response.json();
            displayUserCourses(data.data, user.role);
            updateStatistics(data.data, user.role);
        } else {
            displayNoCourses(user.role);
        }
    } catch (error) {
        console.error('Error loading user courses:', error);
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        displayNoCourses(user.role);
    }
}

function displayUserCourses(courses, role) {
    const container = document.getElementById('coursesContainer');
    
    if (!courses || courses.length === 0) {
        displayNoCourses(role);
        return;
    }
    
    let coursesHtml = '';
    
    courses.forEach(course => {
        const enrollmentInfo = course.enrollmentInfo;
        let statusBadge = '';
        let gradeInfo = '';
        
        if (role === 'student' && enrollmentInfo) {
            const status = enrollmentInfo.status;
            const grade = enrollmentInfo.grade;
            
            if (status === 'completed') {
                statusBadge = '<span class="badge bg-success">Hoàn thành</span>';
                gradeInfo = grade && grade !== 'N/A' ? `<small class="text-muted">Điểm: ${grade}</small>` : '';
            } else if (status === 'enrolled') {
                statusBadge = '<span class="badge bg-primary">Đang học</span>';
            } else {
                statusBadge = '<span class="badge bg-secondary">Unknown</span>';
            }
        } else if (role === 'tutor') {
            const status = course.status;
            if (status === 'active') {
                statusBadge = '<span class="badge bg-success">Đang dạy</span>';
            } else if (status === 'planning') {
                statusBadge = '<span class="badge bg-warning">Đang lên kế hoạch</span>';
            }
        }
        
        coursesHtml += `
            <div class="course-card">
                <div class="d-flex justify-content-between align-items-start">
                    <div class="flex-grow-1">
                        <h6 class="mb-1">${course.courseName || 'Unknown Course'}</h6>
                        <p class="mb-1 text-muted">Mã khóa học: ${course.courseId || 'N/A'}</p>
                        <p class="mb-1 text-muted">${course.description || 'Không có mô tả'}</p>
                        ${role === 'student' ? `<p class="mb-1 text-muted">Giảng viên: ${course.instructorId || 'N/A'}</p>` : ''}
                        <p class="mb-0"><small class="text-muted">Khoa: ${course.department || 'N/A'} | Tín chỉ: ${course.credits || 0}</small></p>
                        ${gradeInfo}
                    </div>
                    <div class="ms-3">
                        ${statusBadge}
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = coursesHtml;
}

function displayNoCourses(role) {
    const container = document.getElementById('coursesContainer');
    let message = '';
    
    if (role === 'student') {
        message = '<p class="text-center text-muted"><i class="fas fa-book-open fa-3x mb-3"></i><br>Bạn chưa đăng ký khóa học nào.</p>';
    } else if (role === 'tutor') {
        message = '<p class="text-center text-muted"><i class="fas fa-chalkboard-teacher fa-3x mb-3"></i><br>Bạn chưa có khóa học nào để giảng dạy.</p>';
    } else {
        message = '<p class="text-center text-muted"><i class="fas fa-cogs fa-3x mb-3"></i><br>Quản trị viên hệ thống.</p>';
    }
    
    container.innerHTML = message;
}

function updateStatistics(courses, role) {
    const totalCoursesElement = document.getElementById('totalCourses');
    const completedCoursesElement = document.getElementById('completedCourses');
    const enrolledCoursesElement = document.getElementById('enrolledCourses');
    
    if (!courses || courses.length === 0) {
        totalCoursesElement.textContent = '0';
        completedCoursesElement.textContent = '0';
        enrolledCoursesElement.textContent = '0';
        return;
    }
    
    totalCoursesElement.textContent = courses.length;
    
    if (role === 'student') {
        const completed = courses.filter(course => 
            course.enrollmentInfo && course.enrollmentInfo.status === 'completed'
        ).length;
        const enrolled = courses.filter(course => 
            course.enrollmentInfo && course.enrollmentInfo.status === 'enrolled'
        ).length;
        
        completedCoursesElement.textContent = completed;
        enrolledCoursesElement.textContent = enrolled;
    } else if (role === 'tutor') {
        const active = courses.filter(course => course.status === 'active').length;
        const planning = courses.filter(course => course.status === 'planning').length;
        
        completedCoursesElement.textContent = active;
        enrolledCoursesElement.textContent = planning;
        
        // Update labels for tutor
        document.querySelector('#completedCourses').nextElementSibling.textContent = 'Đang dạy';
        document.querySelector('#enrolledCourses').nextElementSibling.textContent = 'Đang chuẩn bị';
    } else {
        completedCoursesElement.textContent = '-';
        enrolledCoursesElement.textContent = '-';
    }
}

function getRoleDisplayName(role) {
    const roleNames = {
        'admin': 'Quản trị viên',
        'tutor': 'Gia sư',
        'student': 'Sinh viên'
    };
    return roleNames[role] || role;
}

function logout() {
    // Clear stored data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Redirect to login
    window.location.href = 'login.html';
}