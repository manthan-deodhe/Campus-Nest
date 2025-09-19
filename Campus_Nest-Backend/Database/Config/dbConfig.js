require('dotenv').config(); 

const { Sequelize } = require('sequelize');
const mysql2 = require('mysql2'); 

const sequelize = new Sequelize(process.env.DB_DATABASE, process.env.DB_USERNAME, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: 'mysql',  
  port: process.env.DB_PORT || 3306,
  logging: false,
  dialectModule: mysql2,  
  dialectOptions: {
    ssl: process.env.DB_SSL === 'true' ? {
      require: true,
      rejectUnauthorized: false,
    } : undefined, 
  },
});

module.exports = sequelize;
