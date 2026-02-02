import express from 'express';
import { sequelize } from './models';
import userRoutes from './routes/userRoutes';

const app = express();
const PORT = 3000

app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// fonction async de demarrage du serveur
async function start(): Promise<void> {
    try {
        // authentification bdd
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
        // check connection bdd
        await sequelize.sync({alter: true});
        console.log('Database & tables created!');
        // demarrage du serveur
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to start the server:', error);
        process.exit(1);
    }
}

start();
