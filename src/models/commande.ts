import { Model, InferAttributes, CreationOptional, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';
import User from './user';

export class Commande extends Model<InferAttributes<Commande>>{
    declare id: CreationOptional<number>;
    declare userId: number;
    declare productId: number;
    declare quantity: number;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

Commande.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: 'id'
        },
        allowNull: false,
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    },
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false
    }
},
{
    sequelize,
    modelName: 'Commandes',
    timestamps: true
});

export default Commande;