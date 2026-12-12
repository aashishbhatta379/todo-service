import 'dotenv/config';
import express from 'express';
import {connectDatabase} from './database/connection.js';
import tasks from './routes/tasks.js';
import {errorHandler} from './middleware/errorHandler.js';
const app = express();
app.use(express.json({limit:'100kb'}));
app.use('/api/tasks',tasks);
app.use((req,res)=>res.status(404).json({message:'Route not found'}));
app.use(errorHandler);
try {
    await connectDatabase();
    app.listen(process.env.PORT || 3000, '127.0.0.1',()=>console.log('API started'));
} catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
}