/**
 * API Controllers for JSON responses
 */
import authService from '../services/authService';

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
            // Success - return user info with role-based data
            return res.json({
                success: true,
                message: `Đăng nhập thành công! Chào mừng ${user.fullName}.`,
                user: {
                    username: user.username,
                    fullName: user.fullName,
                    email: user.email,
                    role: user.role,
                    studentId: user.studentId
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
 */
function getPermissionsByRole(role) {
    const roles = authService.getRoles();
    const roleObj = roles.find(r => r.role === role);
    return roleObj ? roleObj.permissions : [];
}

module.exports = {
    handleLoginApi,
    handleUserDataApi
}