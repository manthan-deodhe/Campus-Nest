const { DataTypes } = require("sequelize");
const sequelize = require("../Config/dbConfig");

const Communication = sequelize.define("Communication", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.INTEGER
    },
    propertyId: {
        type: DataTypes.INTEGER
    },
    ownerId: {
        type: DataTypes.INTEGER
    },
    propertyName: {
        type: DataTypes.TEXT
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
        tableName: "communications_table",
        timestamps: false,
    }
);

module.exports = Communication;
