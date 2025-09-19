const Property = require("../../Database/Models/properties");
const User = require("../../Database/Models/users");
const Communication = require('../../Database/Models/communications');

const createCommunication = async (req, res) => {
    const { userId, propertyId } = req.body;

    try {
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const property = await Property.findByPk(propertyId);
        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }

        const ownerId = property.ownerId;
        const propertyName = `${property.capacity} ${property.propertyType} at ${property.propertyName}, ${property.propertyAddress}`;

        const entry = await Communication.findOne({
            where: { userId, propertyId, ownerId, propertyName }
        });

        if (entry) {
            return res.status(208).json({ message: "Communication entry already exists" });
        }

        const newCommunication = await Communication.create({ userId, propertyId, ownerId, propertyName });

        return res.status(201).json({
            message: "New Communication Entry Created Successfully!",
            newCommunication
        });

    } catch (error) {
        console.error("Error creating Communication:", error);
        return res.status(500).json({
            message: "Error creating Communication",
            error
        });
    }
};


const getCommunicationsByUserId = async (req, res) => {
    const { userId } = req.params;
    try {
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        const communications = await Communication.findAll({ where: { userId } });
        return res.status(200).json(communications);
    } catch (error) {
        console.error("Error getting communication entries", error);
        return res.status(500).json({
            message: "Error getting communication entries",
            error
        });
    }
};

const getCommunicationsByPropertyId = async (req, res) => {
    const { propertyId } = req.params;
    try {
        const property = await Property.findByPk(propertyId);
        if (!property) {
            return res.status(404).json({
                message: "property not found",
            });
        }
        const communications = await Communication.findAll({ where: { propertyId } });
        return res.status(200).json(communications);
    } catch (error) {
        console.error("Error getting communication entries", error);
        return res.status(500).json({
            message: "Error getting communication entries",
            error
        });
    }
};

const getCommunicationsByOwnerId = async (req, res) => {
    const { ownerId } = req.params;
    try {
        const user = await User.findByPk(ownerId);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        const communications = await Communication.findAll({ where: { ownerId } });
        return res.status(200).json(communications);
    } catch (error) {
        console.error("Error getting communication entries", error);
        return res.status(500).json({
            message: "Error getting communication entries",
            error
        });
    }
};


module.exports = {
    createCommunication,
    getCommunicationsByOwnerId,
    getCommunicationsByPropertyId,
    getCommunicationsByUserId
}
