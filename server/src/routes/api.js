import express from 'express';
import { 
    handleLoginApi, 
    handleUserDataApi,
    handleUserProfileApi,
    handleUpdateProfileApi,
    handleUserCoursesApi
} from '../controller/apiController';

const router = express.Router();

/**
 * API Routes for frontend communication
 * @param app from express
 */
const initApiRoutes = (app) => {
    // Authentication routes
    router.post('/login', handleLoginApi);
    
    // User management routes
    router.get('/users', handleUserDataApi);
    
    // User profile routes
    router.get('/profile/:username', handleUserProfileApi);
    router.put('/profile/:username', handleUpdateProfileApi);
    
    // User courses routes
    router.get('/courses/:username', handleUserCoursesApi);
    
    // Health check
    router.get('/health', (req, res) => {
        res.json({ status: 'ok', message: 'API is running' });
    });

    return app.use('/api', router);
}

export default initApiRoutes;