const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Stats = sequelize.define('Stats', {
  platform: DataTypes.STRING,
  followers: DataTypes.INTEGER,
  likes: DataTypes.INTEGER,
  comments: DataTypes.INTEGER
});

User.hasMany(Stats);
Stats.belongsTo(User);

module.exports = Stats;
