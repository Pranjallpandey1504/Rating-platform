import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes.js';
import adminRoutes from './routes/admin.routes.js';
import storeRoutes from './routes/store.routes.js';
import ownerRoutes from './routes/owner.routes.js';


const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


app.get('/', (req, res) => res.send('API OK'));
app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/stores', storeRoutes);
app.use('/owner', ownerRoutes);


// 404
app.use((req, res) => res.status(404).json({ message: 'Not found' }));


export default app;