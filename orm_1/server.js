import { DataTypes, Sequelize } from 'sequelize';
import express from 'express';
const app = express();
app.use(express.json());

const sequelize = new Sequelize('courses_db', 'appuser', 'apppass', {
  host: 'localhost',
  pool: 3306,
  dialect: 'mysql',
});

const courses = sequelize.define('courses', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING },
  hours: { type: DataTypes.INTEGER },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
});

async function createDbAndTables() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    app.listen(0, () => {
      console.log('server run...');
    });
  } catch (err) {
    console.error(err.message);
  }
}
createDbAndTables();
