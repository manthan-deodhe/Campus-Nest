const { DataTypes } = require('sequelize');
const sequelize = require('../Config/dbConfig');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    firstName: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    lastName: {
        type: DataTypes.STRING(100),
    },
    phoneNumber: {
        type: DataTypes.STRING(10),
        allowNull: false,
        unique: true
    },
    emailId: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    otp: {
        type: DataTypes.STRING(6),
    },
    userType: {
        type: DataTypes.ENUM('User', 'Owner', 'Admin', 'Verifier'),
        defaultValue: 'User'
    },
    token: {
        type: DataTypes.TEXT,
        defaultValue: null
    },
    verifierStatus: {
        type: DataTypes.ENUM('IsOwner', 'NotVerified', 'Requested', 'IsVerifier'),
        defaultValue: 'NotVerified'
    },
    likedProperties: {
        type: DataTypes.JSON
    },
    isEmailSent: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    isBlocked: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        onUpdate: DataTypes.NOW
    }
}, {
    tableName: 'users_table',
    timestamps: false
});

module.exports = User;
