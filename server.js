import express, { json } from 'express';
import { connect } from 'mongoose';
import { config } from 'dotenv';
import cors from 'cors';

config();
const app = express();

app.use(cors());
app.use(json());

// Database Connection
connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Inside server.js
const customerRoutes = require('./app/routes/customerRoutes');
const authRoutes = require('./app/routes/authRoutes');
const caseRoutes = require('./app/routes/caseRoutes');

// API Middlewares
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes); // This activates the routes above
app.use('/api/cases', caseRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));