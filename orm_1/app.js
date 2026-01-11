import { DataTypes, Sequelize } from 'sequelize';
import express from 'express';
const app = express();
app.use(express.json());

const sequelize = new Sequelize('courses_db', 'appuser', 'apppass', {
  host: '127.0.0.1',
  pool: 3306,
  dialect: 'mysql',
});

const courses = sequelize.define('courses', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  hours: { type: DataTypes.INTEGER, allowNull: false },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
});

function createDbAndTables() {
  sequelize.authenticate();
  sequelize.sync();
  console.log('conjnect');
}
createDbAndTables();
