const { DataTypes } = require("sequelize");
const sequelize = require("/config/database.js");

const Book = sequelize.define("Book", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    publicationYear: {
        type: DataTypes.INTEGER,
        allowNUll: false
    },
    pages: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Book;
