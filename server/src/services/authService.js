import fs from 'fs';
import path from 'path';

/**
 * HCMUT SSO Authentication Service
 * Temporary file-based authentication system
 */
class AuthService {
    constructor() {
        this.usersFilePath = path.join(__dirname, '../HCMUT_SSO/users.txt');
        this.rolesFilePath = path.join(__dirname, '../HCMUT_SSO/roles.txt');
    }

    /**
     * Read and parse users from file
     * @returns {Array} Array of user objects
     */
    getUsers() {
        try {
            const data = fs.readFileSync(this.usersFilePath, 'utf8');
            const lines = data.split('\n').filter(line => 
                line.trim() && !line.startsWith('#')
            );
            
            return lines.map(line => {
                const [username, password, role, fullName, email, studentId] = line.split('|');
                return {
                    username: username?.trim(),
                    password: password?.trim(),
                    role: role?.trim(),
                    fullName: fullName?.trim(),
                    email: email?.trim(),
                    studentId: studentId?.trim()
                };
            });
        } catch (error) {
            console.error('Error reading users file:', error);
            return [];
        }
    }

    /**
     * Read and parse roles from file
     * @returns {Array} Array of role objects
     */
    getRoles() {
        try {
            const data = fs.readFileSync(this.rolesFilePath, 'utf8');
            const lines = data.split('\n').filter(line => 
                line.trim() && !line.startsWith('#')
            );
            
            return lines.map(line => {
                const [role, permissions, description] = line.split('|');
                return {
                    role: role?.trim(),
                    permissions: permissions?.trim().split(',').map(p => p.trim()),
                    description: description?.trim()
                };
            });
        } catch (error) {
            console.error('Error reading roles file:', error);
            return [];
        }
    }

    /**
     * Validate email format
     * @param {string} email 
     * @returns {boolean}
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validate username based on role requirements
     * @param {string} username 
     * @param {string} role 
     * @returns {boolean}
     */
    isValidUsernameForRole(username, role) {
        if (role === 'admin') {
            // Admin có thể dùng username thông thường
            return true;
        } else if (role === 'tutor' || role === 'student') {
            // Tutor và Student phải dùng email
            return this.isValidEmail(username);
        }
        return false;
    }

    /**
     * Authenticate user with username and password
     * @param {string} username 
     * @param {string} password 
     * @returns {Object|null} User object if valid, null if invalid
     */
    authenticate(username, password) {
        const users = this.getUsers();
        const user = users.find(u => 
            u.username === username && u.password === password
        );
        
        if (user) {
            // Remove password from returned object
            const { password: _, ...userWithoutPassword } = user;
            return userWithoutPassword;
        }
        
        return null;
    }

    /**
     * Get user by username
     * @param {string} username 
     * @returns {Object|null} User object without password
     */
    getUserByUsername(username) {
        const users = this.getUsers();
        const user = users.find(u => u.username === username);
        
        if (user) {
            const { password: _, ...userWithoutPassword } = user;
            return userWithoutPassword;
        }
        
        return null;
    }

    /**
     * Check if user has specific permission
     * @param {string} role 
     * @param {string} permission 
     * @returns {boolean}
     */
    hasPermission(role, permission) {
        const roles = this.getRoles();
        const roleObj = roles.find(r => r.role === role);
        
        if (!roleObj) return false;
        
        // Admin has all permissions
        if (roleObj.permissions.includes('all')) return true;
        
        return roleObj.permissions.includes(permission);
    }

    /**
     * Get all users by role
     * @param {string} role 
     * @returns {Array} Array of users with specified role
     */
    getUsersByRole(role) {
        const users = this.getUsers();
        return users
            .filter(u => u.role === role)
            .map(u => {
                const { password: _, ...userWithoutPassword } = u;
                return userWithoutPassword;
            });
    }
}

export default new AuthService();