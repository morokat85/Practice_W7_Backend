const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "Attendance_Tracker",
  "root",
  "",
  {
    host: "localhost",
    dialect: "mysql"
  }
);
