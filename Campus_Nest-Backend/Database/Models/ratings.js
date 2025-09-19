const { DataTypes } = require("sequelize");
const sequelize = require("../Config/dbConfig");

const Rating = sequelize.define("Rating", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    verifierId: {
        type: DataTypes.INTEGER
    },
    propertyId: {
        type: DataTypes.INTEGER
    },
    ratings: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    incentiveGiven:{
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    rateOutOfFive:{
        type: DataTypes.FLOAT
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
},
    {
        tableName: "ratings_table",
        timestamps: false,
    }
);

module.exports = Rating;
