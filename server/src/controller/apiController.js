/**
 * API Controllers for JSON responses
 */
import authService from '../services/authService';
import dataCoreService from '../services/dataCoreService';

const handleLoginApi = (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.'
            });
        }
        
        // Authenticate with HCMUT SSO system
        const user = authService.authenticate(username, password);
        
        if (user) {
            // Get detailed profile from DataCore
            const userProfile = dataCoreService.getUserProfile(username);
            
            // Success - return user info with role-based data
            return res.json({
                success: true,
                message: `Đăng nhập thành công! Chào mừng ${userProfile?.fullName || username}.`,
                user: {
                    username: user.username,
                    role: user.role,
                    fullName: userProfile?.fullName || '',
                    email: userProfile?.email || '',
                    studentId: userProfile?.studentId || '',
                    department: userProfile?.department || '',
                    phone: userProfile?.phone || ''
                },
                // Generate simple token (in production, use JWT)
                token: `hcmut-${user.role}-${Date.now()}`,
                permissions: getPermissionsByRole(user.role)
            });
        } else {
            // Authentication failed
            return res.status(401).json({
                success: false,
                message: 'Tên đăng nhập hoặc mật khẩu không đúng. Vui lòng kiểm tra lại.'
            });
        }
    } catch (error) {
        console.error('Login API error:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server. Vui lòng thử lại.'
        });
    }
}

/**
 * Check if username is admin format
 * @param {string} username 
 * @returns {boolean}
 */
function isAdminUsername(username) {
    // Admin usernames: admin, longadmin, etc. (không có @ symbol)
    return !username.includes('@');
}

/**
 * Get role display name in Vietnamese
 * @param {string} role 
 * @returns {string}
 */
function getRoleDisplayName(role) {
    const roleNames = {
        'admin': 'Quản trị viên',
        'tutor': 'Gia sư',
        'student': 'Sinh viên'
    };
    return roleNames[role] || role;
}

const handleUserDataApi = (req, res) => {
    try {
        // TODO: Add authentication check here
        // const token = req.headers.authorization;
        
        // Get users by role or all users
        const { role } = req.query;
        
        let users;
        if (role) {
            users = authService.getUsersByRole(role);
        } else {
            // Return all users (admin only)
            users = authService.getUsers().map(u => {
                const { password: _, ...userWithoutPassword } = u;
                return userWithoutPassword;
            });
        }
        
        return res.json({
            success: true,
            data: users,
            total: users.length,
            roles: authService.getRoles()
        });
    } catch (error) {
        console.error('User data API error:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy dữ liệu người dùng.'
        });
    }
}

/**
 * Get permissions by role
 * @param {string} role 
 * @returns {Array} Array of permissions
/**
 * Handle user profile API endpoints
 */
const handleUserProfileApi = (req, res) => {
    try {
        const { username } = req.params;
        
        if (!username) {
            return res.status(400).json({
                success: false,
                message: 'Username is required'
            });
        }

        const userProfile = dataCoreService.getUserProfile(username);
        
        if (userProfile) {
            return res.json({
                success: true,
                data: userProfile
            });
        } else {
            return res.status(404).json({
                success: false,
                message: 'User profile not found'
            });
        }
    } catch (error) {
        console.error('Error fetching user profile:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

/**
 * Handle update user profile API
 */
const handleUpdateProfileApi = (req, res) => {
    try {
        const { username } = req.params;
        const profileData = req.body;
        
        if (!username) {
            return res.status(400).json({
                success: false,
                message: 'Username is required'
            });
        }

        const success = dataCoreService.updateUserProfile(username, profileData);
        
        if (success) {
            return res.json({
                success: true,
                message: 'Profile updated successfully'
            });
        } else {
            return res.status(400).json({
                success: false,
                message: 'Failed to update profile'
            });
        }
    } catch (error) {
        console.error('Error updating user profile:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

/**
 * Get user courses (enrollments for students, taught courses for tutors)
 */
const handleUserCoursesApi = (req, res) => {
    try {
        const { username } = req.params;
        const { role } = req.query;
        
        if (!username) {
            return res.status(400).json({
                success: false,
                message: 'Username is required'
            });
        }

        let courses = [];
        if (role === 'student') {
            const enrollments = dataCoreService.getUserEnrollments(username);
            const allCourses = dataCoreService.getAllCourses();
            courses = enrollments.map(enrollment => {
                const course = allCourses.find(c => c.courseId === enrollment.courseId);
                return {
                    ...course,
                    enrollmentInfo: enrollment
                };
            });
        } else if (role === 'tutor') {
            courses = dataCoreService.getTutorCourses(username);
        }
        
        return res.json({
            success: true,
            data: courses
        });
    } catch (error) {
        console.error('Error fetching user courses:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

/**
 * Helper function to get permissions by role
 */
function getPermissionsByRole(role) {
    const roles = authService.getRoles();
    const roleObj = roles.find(r => r.role === role);
    return roleObj ? roleObj.permissions : [];
}

module.exports = {
    handleLoginApi,
    handleUserDataApi,
    handleUserProfileApi,
    handleUpdateProfileApi,
    handleUserCoursesApi
}