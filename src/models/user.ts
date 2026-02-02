import { Model, InferAttributes, CreationOptional, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

export class User extends Model<InferAttributes<User>>{
    declare id: CreationOptional<number>;
    declare username: string;
    declare email: string;
    declare password: string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

User.init(
    {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
}},
{
    sequelize,
    modelName: 'User',
    timestamps: true
});

export default User;
