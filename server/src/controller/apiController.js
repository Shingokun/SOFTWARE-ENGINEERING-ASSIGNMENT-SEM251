/**
 * API Controllers for JSON responses
 */

const handleLoginApi = (req, res) => {
    try {
        const { username, password } = req.body;
        
        // TODO: Add real authentication logic here
        // For now, just demo validation
        if (username === 'admin' && password === 'admin123') {
            // Success - return JSON response
            return res.json({
                success: true,
                message: 'Đăng nhập thành công',
                user: {
                    id: 1,
                    username: username,
                    role: 'admin'
                },
                // You can add JWT token here later
                token: 'demo-token-' + Date.now()
            });
        } else {
            // Failed - return error JSON
            return res.status(401).json({
                success: false,
                message: 'Tên đăng nhập hoặc mật khẩu không đúng. Vui lòng thử lại.'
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

const handleUserDataApi = (req, res) => {
    try {
        // TODO: Add authentication check here
        // const token = req.headers.authorization;
        
        // Mock user data
        const users = [
            { id: 1, name: 'Nguyễn Văn A', email: 'nguyenvana@example.com', role: 'student' },
            { id: 2, name: 'Trần Thị B', email: 'tranthib@example.com', role: 'tutor' },
            { id: 3, name: 'Lê Văn C', email: 'levanc@example.com', role: 'admin' }
        ];
        
        return res.json({
            success: true,
            data: users,
            total: users.length
        });
    } catch (error) {
        console.error('User data API error:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy dữ liệu người dùng.'
        });
    }
}

module.exports = {
    handleLoginApi,
    handleUserDataApi
}