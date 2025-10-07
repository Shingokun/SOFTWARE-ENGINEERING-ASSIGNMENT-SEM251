# HCMUT DATACORE - README
# Documentation for the HCMUT Data Core System

## 📁 Structure Overview

```
HCMUT_DATACORE/
├── users.txt         # User accounts (admin, tutor, student)
├── roles.txt         # Role permissions
├── courses.txt       # Course information
├── enrollments.txt   # Student course enrollments
├── config.txt        # System configuration
└── README.md         # This documentation
```

## 📋 Data Formats

### Users Database (users.txt)
Format: `username|password|role|fullName|email|studentId|department|phone`

### Roles Database (roles.txt)
Format: `role|permissions|description`

### Courses Database (courses.txt)
Format: `courseId|courseName|instructorId|department|credits|description|status`

### Enrollments Database (enrollments.txt)
Format: `enrollmentId|studentId|courseId|enrollDate|status|grade`

## 🔐 User Roles

### Admin
- **Username**: admin, longadmin
- **Permissions**: All system permissions
- **Capabilities**: User management, system configuration, reports

### Tutor
- **Username**: tutor1, tutor2, tutor3
- **Permissions**: Course management, student interaction, grading
- **Capabilities**: Create courses, grade assignments, view student progress

### Student
- **Username**: long, student1, student2, student3, du
- **Permissions**: Course viewing, enrollment, assignment submission
- **Capabilities**: Enroll in courses, submit assignments, view grades

## 🚀 Usage

This data core serves as a temporary file-based database for the HCMUT tutoring system. In production, this should be migrated to a proper database system like PostgreSQL or MongoDB.

## 🔧 Configuration

System settings are stored in `config.txt` and can be modified to change behavior:
- Authentication settings
- File upload limits
- Email configuration
- Logging preferences

## 📊 Sample Data

The system comes pre-loaded with sample data for testing:
- 2 admin accounts
- 3 tutor accounts  
- 5 student accounts
- 5 sample courses
- 8 enrollment records

## 🔄 Future Enhancements

- Database migration tools
- Data validation layers
- Backup and restore functionality
- Data encryption for sensitive information
- Audit logging for data changes