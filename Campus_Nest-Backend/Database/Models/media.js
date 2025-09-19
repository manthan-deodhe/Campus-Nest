const { DataTypes } = require("sequelize");
const sequelize = require("../Config/dbConfig");

const Media = sequelize.define("Media",{
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    mediaLink: {
        type: DataTypes.STRING,
        allowNull: false
    },
    mediaType: {
        type: DataTypes.ENUM('Image','Video')
    },
    propertyId: {
        type: DataTypes.INTEGER,
        allowNull: false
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
    tableName: "media_table",
    timestamps: false,
  }
);

module.exports = Media;
