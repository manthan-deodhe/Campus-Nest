const { DataTypes } = require("sequelize");
const sequelize = require("../Config/dbConfig");


const Property = sequelize.define("Property", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  propertyName: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  ownerId: {
    type: DataTypes.INTEGER,
  },
  propertyAddress: {
    type: DataTypes.TEXT,
  },
  propertyLocation: {
    type: DataTypes.JSON,
    defaultValue : {}
  },
  propertyType: {
    type: DataTypes.ENUM("PG", "Hostel", "Flat"),
  },
  capacity: {
    type: DataTypes.STRING(45),
    allowNull: false,
  },
  preferredTenants: {
    type: DataTypes.ENUM("Male", "Female", "Any"),
    defaultValue: "Any",
  },
  rent: {
    type: DataTypes.INTEGER,
  },
  facilities: {
    type: DataTypes.JSON,
  },
  rating: {
    type: DataTypes.FLOAT
  },
  isBlocked: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isAvailable: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    onUpdate: DataTypes.NOW,
  },
}, {
  tableName: "properties_table",
  timestamps: false,
});

module.exports = Property;
