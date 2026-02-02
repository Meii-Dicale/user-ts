import { sequelize } from '../config/database';
import User from './user';
import Commande from './commande';

User.hasMany(Commande, { foreignKey: 'userId', as: 'commandes' });
Commande.belongsTo(User, { foreignKey: 'userId', as: 'user' });

export { sequelize, User, Commande };

