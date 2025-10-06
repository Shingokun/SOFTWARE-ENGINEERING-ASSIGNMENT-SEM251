import express from 'express';
import cors from 'cors';
import initApiRoutes from './routes/api';
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

// Enable CORS for frontend communication
app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true
}));

// Parse URL-encoded bodies (for form data)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//init API routes (for frontend)
initApiRoutes(app); 



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}); 