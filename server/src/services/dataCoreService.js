import fs from 'fs';
import path from 'path';

/**
 * HCMUT DataCore Service
 * Manages user profile information and system data
 */
class DataCoreService {
    constructor() {
        this.usersFilePath = path.join(__dirname, '../HCMUT_DATACORE/users.txt');
        this.coursesFilePath = path.join(__dirname, '../HCMUT_DATACORE/courses.txt');
        this.enrollmentsFilePath = path.join(__dirname, '../HCMUT_DATACORE/enrollments.txt');
        this.configFilePath = path.join(__dirname, '../HCMUT_DATACORE/config.txt');
    }

    /**
     * Get user profile information by username
     * @param {string} username 
     * @returns {Object|null} User profile or null if not found
     */
    getUserProfile(username) {
        try {
            const data = fs.readFileSync(this.usersFilePath, 'utf8');
            const lines = data.split('\n').filter(line => 
                line.trim() && !line.startsWith('#')
            );
            
            const userLine = lines.find(line => {
                const [user] = line.split('|');
                return user?.trim() === username;
            });

            if (userLine) {
                const [user, password, role, fullName, email, studentId, department, phone] = userLine.split('|');
                return {
                    username: user?.trim(),
                    role: role?.trim(),
                    fullName: fullName?.trim(),
                    email: email?.trim(),
                    studentId: studentId?.trim(),
                    department: department?.trim(),
                    phone: phone?.trim()
                };
            }
            
            return null;
        } catch (error) {
            console.error('Error reading user profile:', error);
            return null;
        }
    }

    /**
     * Update user profile information
     * @param {string} username 
     * @param {Object} profileData 
     * @returns {boolean} Success status
     */
    updateUserProfile(username, profileData) {
        try {
            const data = fs.readFileSync(this.usersFilePath, 'utf8');
            const lines = data.split('\n');
            
            let updated = false;
            const updatedLines = lines.map(line => {
                if (line.trim() && !line.startsWith('#')) {
                    const [user] = line.split('|');
                    if (user?.trim() === username) {
                        // Update the line with new profile data
                        const [, password, role] = line.split('|');
                        const newLine = [
                            username,
                            password?.trim() || '',
                            role?.trim() || '',
                            profileData.fullName || '',
                            profileData.email || '',
                            profileData.studentId || '',
                            profileData.department || '',
                            profileData.phone || ''
                        ].join('|');
                        updated = true;
                        return newLine;
                    }
                }
                return line;
            });

            if (updated) {
                fs.writeFileSync(this.usersFilePath, updatedLines.join('\n'));
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('Error updating user profile:', error);
            return false;
        }
    }

    /**
     * Get all courses
     * @returns {Array} Array of course objects
     */
    getAllCourses() {
        try {
            const data = fs.readFileSync(this.coursesFilePath, 'utf8');
            const lines = data.split('\n').filter(line => 
                line.trim() && !line.startsWith('#')
            );
            
            return lines.map(line => {
                const [courseId, courseName, instructorId, department, credits, description, status] = line.split('|');
                return {
                    courseId: courseId?.trim(),
                    courseName: courseName?.trim(),
                    instructorId: instructorId?.trim(),
                    department: department?.trim(),
                    credits: parseInt(credits?.trim()) || 0,
                    description: description?.trim(),
                    status: status?.trim()
                };
            });
        } catch (error) {
            console.error('Error reading courses:', error);
            return [];
        }
    }

    /**
     * Get user enrollments
     * @param {string} username 
     * @returns {Array} Array of enrollment objects
     */
    getUserEnrollments(username) {
        try {
            const data = fs.readFileSync(this.enrollmentsFilePath, 'utf8');
            const lines = data.split('\n').filter(line => 
                line.trim() && !line.startsWith('#')
            );
            
            return lines
                .filter(line => {
                    const [, studentId] = line.split('|');
                    return studentId?.trim() === username;
                })
                .map(line => {
                    const [enrollmentId, studentId, courseId, enrollDate, status, grade] = line.split('|');
                    return {
                        enrollmentId: enrollmentId?.trim(),
                        studentId: studentId?.trim(),
                        courseId: courseId?.trim(),
                        enrollDate: enrollDate?.trim(),
                        status: status?.trim(),
                        grade: grade?.trim() || 'N/A'
                    };
                });
        } catch (error) {
            console.error('Error reading enrollments:', error);
            return [];
        }
    }

    /**
     * Get courses taught by a tutor
     * @param {string} tutorUsername 
     * @returns {Array} Array of course objects
     */
    getTutorCourses(tutorUsername) {
        try {
            const courses = this.getAllCourses();
            return courses.filter(course => course.instructorId === tutorUsername);
        } catch (error) {
            console.error('Error getting tutor courses:', error);
            return [];
        }
    }
}

export default new DataCoreService();