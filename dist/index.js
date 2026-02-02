"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const models_1 = require("./models");
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const app = (0, express_1.default)();
const PORT = 3000;
app.use(express_1.default.json());
// Routes
app.use('/api/users', userRoutes_1.default);
// fonction async de demarrage du serveur
async function start() {
    try {
        // authentification bdd
        await models_1.sequelize.authenticate();
        console.log('Connection has been established successfully.');
        // check connection bdd
        await models_1.sequelize.sync({ alter: true });
        console.log('Database & tables created!');
        // demarrage du serveur
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error('Unable to start the server:', error);
        process.exit(1);
    }
}
start();
//# sourceMappingURL=index.js.map