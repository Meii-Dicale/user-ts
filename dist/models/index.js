"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Commande = exports.User = exports.sequelize = void 0;
const database_1 = require("../config/database");
Object.defineProperty(exports, "sequelize", { enumerable: true, get: function () { return database_1.sequelize; } });
const user_1 = __importDefault(require("./user"));
exports.User = user_1.default;
const commande_1 = __importDefault(require("./commande"));
exports.Commande = commande_1.default;
user_1.default.hasMany(commande_1.default, { foreignKey: 'userId', as: 'commandes' });
commande_1.default.belongsTo(user_1.default, { foreignKey: 'userId', as: 'user' });
//# sourceMappingURL=index.js.map