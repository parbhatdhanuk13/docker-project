const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/database');

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100)
    },
    email: {
      type: DataTypes.STRING(150)
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    tableName: 'users',
  }
);

module.exports = User;