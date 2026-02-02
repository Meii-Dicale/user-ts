import {Sequelize} from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

const sequelize = new Sequelize({
    host: 'localhost',
    port: 5432,
    database: process.env.DB_NAME || '',
    username: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    dialect: 'postgres',

    logging: process.env.NODE_ENV === 'development' ? console.log : false

});

export  {sequelize};