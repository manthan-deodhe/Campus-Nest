const { Sequelize, Op } = require("sequelize");
const Property = require("../../Database/Models/properties");
const User = require("../../Database/Models/users");

const getAllProperties = async (req, res) => {
    try {
        const properties = await Property.findAll();
        return res.status(200).json(properties);
    } catch (error) {
        return res.status(500).json({
            message: "Error getting properties",
            error
        });
    }
};

const getPropertyById = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await Property.findByPk(id);
        if (!property) {
            return res.status(404).json({
                message: "property not found",
            });
        }
        return res.status(200).json(property);
    } catch (error) {
        return res.status(500).json({
            message: "Error getting property",
            error
        });
    }
}

const getAllPropertiesByOwnerId = async (req, res) => {
    try {
        const { ownerId } = req.params;
        const owner = await User.findByPk(ownerId);
        if (!owner) {
            return res.status(404).json({
                message: "owner not found",
            });
        }
        if (owner.userType != 'Owner') {
            return res.status(403).json({
                message: "You are not an owner",
            })
        }

        const properties = await Property.findAll({ where: { ownerId } });
        return res.status(200).json(properties);
    } catch (error) {
        return res.status(500).json({
            message: "Error getting properties",
            error
        });
    }
}

const createProperty = async (req, res) => {

    try {
        const { propertyName, ownerId, propertyAddress, propertyLocation, propertyType, capacity, rent } = req.body;
        if (!propertyName || !capacity || !rent || !ownerId) {
            return res.status(400).json({ message: "propertyName, propertyLocation, capacity, rent, ownerId is required" });
        };
        const owner = await User.findByPk(ownerId);
        if (!owner) {
            return res.status(404).json({
                message: "owner not found",
            });
        }
        if (owner.userType != 'Owner') {
            return res.status(403).json({
                message: "You are not an owner",
            })
        }
        const newProperty = await Property.create({ propertyName, ownerId, propertyAddress, propertyLocation, propertyType, capacity, rent });
        return res.status(201).json({
            message: "new property created successfully!!!!",
            newProperty
        })

    } catch (error) {
        console.error("error creating property", error);
        return res.status(500).json({
            message: "Error creating property",
            error
        })

    }

}

const updatePropertyById = async (req, res) => {
    const { id } = req.params;
    const {
        propertyName,
        propertyAddress,
        propertyLocation,
        propertyType,
        capacity,
        preferredTenants,
        facilities,
        rent
    } = req.body;

    if (!id) {
        return res.status(400).json({ message: 'ID parameter is required.' });
    }

    try {
        // Find the existing property
        const property = await Property.findOne({ where: { id } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }

        // Prepare an object for the fields to update
        const updateFields = {};
        if (propertyName !== undefined) updateFields.propertyName = propertyName;
        if (propertyAddress !== undefined) updateFields.propertyAddress = propertyAddress;
        if (propertyLocation !== undefined) updateFields.propertyLocation = propertyLocation;
        if (propertyType !== undefined) updateFields.propertyType = propertyType;
        if (capacity !== undefined) updateFields.capacity = capacity;
        if (preferredTenants !== undefined) updateFields.preferredTenants = preferredTenants;
        if (facilities !== undefined) updateFields.facilities = facilities;
        if (rent !== undefined) updateFields.rent = rent;

        // Update the property with the collected fields
        await property.update(updateFields);

        // Fetch the updated property from the database
        const updatedProperty = await Property.findOne({ where: { id } });

        return res.status(200).json({
            message: 'Property updated successfully.',
            property: updatedProperty
        });

    } catch (error) {
        console.error('Error updating property:', error);
        return res.status(500).json({ message: 'Error updating property.' });
    }
};

const blockProperty = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await Property.findOne({ where: { id } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }
        if (property.isBlocked) {
            return res.status(401).json({ message: 'Property is already blocked.' });
        }
        property.isBlocked = true;
        await property.save();
        return res.status(200).json({
            message: 'Property updated successfully.',
            property: property
        });
    } catch (error) {
        console.error('Error blocking property:', error);
        return res.status(500).json({ message: 'Error blocking property.' });
    }

}

const unBlockProperty = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await Property.findOne({ where: { id } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }
        if (!property.isBlocked) {
            return res.status(401).json({ message: 'Property is already unblocked.' });
        }
        property.isBlocked = false;
        await property.save();
        return res.status(200).json({
            message: 'Property updated successfully.',
            property: property
        });
    } catch (error) {
        console.error('Error unblocking property:', error);
        return res.status(500).json({ message: 'Error unblocking property.' });
    }

}

const verifyProperty = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await Property.findOne({ where: { id } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }
        if (property.isVerified) {
            return res.status(401).json({ message: 'Property is already verified.' });
        }
        property.isVerified = true;
        await property.save();
        return res.status(200).json({
            message: 'Property updated successfully.',
            property: property
        });
    } catch (error) {
        console.error('Error Verifying property:', error);
        return res.status(500).json({ message: 'Error verifying property.' });
    }

}

const unVerifyProperty = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await Property.findOne({ where: { id } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }
        if (!property.isVerified) {
            return res.status(401).json({ message: 'Property is not verified.' });
        }
        property.isVerified = false;
        await property.save();
        return res.status(200).json({
            message: 'Property updated successfully.',
            property: property
        });
    } catch (error) {
        console.error('Error Verifying property:', error);
        return res.status(500).json({ message: 'Error verifying property.' });
    }

}

const markPropertyUnavailable = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await Property.findOne({ where: { id } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }
        if (!property.isAvailable) {
            return res.status(401).json({ message: 'Property is already unavailable.' });
        }
        property.isAvailable = false;
        await property.save();
        return res.status(200).json({
            message: 'Property updated successfully.',
            property: property
        });
    } catch (error) {
        console.error('Error marking property unavailable:', error);
        return res.status(500).json({ message: 'Error marking property unavailable.' });
    }

}

const markPropertyAvailable = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await Property.findOne({ where: { id } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }
        if (property.isAvailable) {
            return res.status(401).json({ message: 'Property is already available.' });
        }
        property.isAvailable = true;
        await property.save();
        return res.status(200).json({
            message: 'Property updated successfully.',
            property: property
        });
    } catch (error) {
        console.error('Error marking property available:', error);
        return res.status(500).json({ message: 'Error marking property available.' });
    }

}

const getAllUnblockedAndAvailableProperties = async (req, res) => {
    try {
        const properties = await Property.findAll(
            {
                where: {
                    isBlocked: false,
                    isAvailable: true
                }
            }
        );
        return res.status(200).json(properties);
    } catch (error) {
        return res.status(500).json({
            message: "Error getting properties",
            error
        });
    }
};

const getAllPropertiesByLocationAddress = async (req, res) => {
    try {
        const { latitude, longitude } = req.body;
        const radiusInKm = 5;

        // Calculate latitude and longitude change based on radius
        const latChange = radiusInKm / 111;  // Approx. 1 degree latitude = 111 km
        const lonChange = radiusInKm / (111 * Math.cos((latitude * Math.PI) / 180)); // Adjust for longitude at given latitude

        // Calculate the minimum and maximum latitude and longitude
        const latMin = latitude - latChange;
        const latMax = latitude + latChange;
        const lonMin = longitude - lonChange;
        const lonMax = longitude + lonChange;

        // Query to find properties within the calculated range and additional filters
        const properties = await Property.findAll({
            where: {
                [Op.and]: [
                    Sequelize.where(Sequelize.json('propertyLocation.latitude'), {
                        [Op.between]: [latMin, latMax]
                    }),
                    Sequelize.where(Sequelize.json('propertyLocation.longitude'), {
                        [Op.between]: [lonMin, lonMax]
                    }),
                    { isBlocked: false },
                    { isAvailable: true }
                ]
            }
        });

        return res.status(200).json(properties);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Error getting properties",
            error
        });
    }
};


const getAllLikedPropertiesByUserId = async (req, res) => {
    const { userId } = req.params;

    try {
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const likedIds = user.likedProperties;

        if (!Array.isArray(likedIds) || likedIds.length === 0) {
            return res.status(200).json([]);
        }

        const likedProperties = await Property.findAll({
            where: {
                id: { [Op.in]: likedIds }
            }
        });

        return res.status(200).json(likedProperties);

    } catch (error) {
        console.error('Error fetching liked properties:', error);
        return res.status(500).json({
            message: "Internal server error",
            error
        });
    }
};





module.exports = {
    getAllProperties,
    getPropertyById,
    createProperty,
    updatePropertyById,
    blockProperty,
    unBlockProperty,
    verifyProperty,
    unVerifyProperty,
    markPropertyAvailable,
    markPropertyUnavailable,
    getAllUnblockedAndAvailableProperties,
    getAllPropertiesByOwnerId,
    getAllPropertiesByLocationAddress,
    getAllLikedPropertiesByUserId
}