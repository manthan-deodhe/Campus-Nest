const Rating = require('../../Database/Models/ratings');
const User = require('../../Database/Models/users');
const Property = require('../../Database/Models/properties');

const createRatingEntry = async (req, res) => {
    const { verifierId, propertyId, ratings } = req.body;
    try {
        const user = await User.findOne({ where: { id: verifierId } });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }
        if (user.verifierStatus !== 'IsVerifier') {
            return res.status(401).json({ message: 'User is not verifier.' });
        }

        const property = await Property.findOne({ where: { id: propertyId } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }

        const ratingValues = Object.values(ratings);
        const totalScore = ratingValues.reduce((sum, val) => sum + val, 0);
        const averageOutOf5 = totalScore / ratingValues.length;

        const rateOutOfFive = averageOutOf5.toFixed(2);

        property.rating = averageOutOf5.toFixed(2);
        property.isVerified = true;
        await property.save();

        const newEntry = await Rating.create({ verifierId, propertyId, ratings, rateOutOfFive });
        return res.status(200).json({
            message: "Rating created successfully", newEntry
        });

    } catch (error) {
        console.error("Error creating rating", error);
        return res.status(500).json({
            message: "Error creating rating",
            error
        });
    }
};

const getAllRatingsOfTheProperty = async (req, res) => {
    const { propertyId } = req.params;

    try {
        const property = await Property.findOne({ where: { id: propertyId } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        };

        if (!property.isVerified) {
            return res.status(400).json({ message: 'Property not verified.' });
        };

        const ratings = await Rating.findOne({ where: { propertyId } });
        return res.status(200).json(ratings);

    } catch (error) {
        console.error("Error getting ratings", error);
        return res.status(500).json({
            message: "Error getting ratings",
            error
        })
    }
}

const getAllTheHistoryOfTheVerifier = async (req, res) => {
    const { verifierId } = req.params;

    try {
        const verifier = await User.findOne({ where: { id: verifierId } });
        if (!verifier) {
            return res.status(404).json({ message: 'User not found.' });
        };

        if (verifier.userType !== 'Verifier') {
            return res.status(400).json({ message: 'User is not a verifier.' });
        };

        const history = await Rating.findAll({ where: { verifierId } });
        return res.status(200).json(history);

    } catch (error) {
        console.error("Error getting history", error);
        return res.status(500).json({
            message: "Error getting history",
            error
        })
    }
}

const getAllRatings = async (req, res) => {
    try {

        const ratings = await Rating.findAll();
        return res.status(200).json(ratings);

    } catch (error) {
        console.error("Error getting ratings", error);
        return res.status(500).json({
            message: "Error getting ratings",
            error
        })
    }
}

const incentivizeTheVerifier = async (req, res) => {
    const { propertyId } = req.params;

    try {
        const rating = await Rating.findOne({ where: { propertyId } });
        if (!rating) {
            return res.status(404).json({ message: 'Property not rated or verified.' });
        };

        rating.incentiveGiven = true;
        await rating.save();


        return res.status(200).json({
            message: 'Incentive given to the verifier.',
            rating
        });

    } catch (error) {
        console.error("Error giving incentive", error);
        return res.status(500).json({
            message: "Error giving incentive",
            error
        })
    }
};

const getAllTheIncentivizedRatingsByPropertyId = async (req, res) => {
    const { verifierId } = req.params;

    try {
        const verifier = await User.findOne({ where: { id: verifierId } });
        if (!verifier) {
            return res.status(404).json({ message: 'User not found.' });
        };
        const ratings = await Rating.findAll({
            where: {
                verifierId,
                incentiveGiven: true
            }
        });
        return res.status(200).json(ratings);

    } catch (error) {
        console.error("Error getting ratings", error);
        return res.status(500).json({
            message: "Error getting ratings",
            error
        })
    }
}

module.exports = {
    createRatingEntry,
    getAllRatingsOfTheProperty,
    getAllTheHistoryOfTheVerifier,
    getAllRatings,
    incentivizeTheVerifier,
    getAllTheIncentivizedRatingsByPropertyId
}