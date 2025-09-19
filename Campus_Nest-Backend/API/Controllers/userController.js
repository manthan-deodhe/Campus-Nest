const User = require('../../Database/Models/users');
const Property = require('../../Database/Models/properties');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({
            message: "Error getting user",
            error
        });
    }
};

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                message: "user not found"
            });
        }

        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({
            message: "Error getting user",
            error
        });
    }
}

const createUser = async (req, res) => {
    try {
        const { firstName, lastName, phoneNumber, emailId, password, otp, userType } = req.body;
        if (!firstName || !emailId || !password || !phoneNumber || !lastName || !userType) {
            return res.status(400).json({ message: "firstName, lastName, emailId,password,phone number and userType is required" });
        }
        const existingUser = await User.findOne({ where: { emailId } });

        if (existingUser) {
            return res.status(409).json({ message: "Email already exists." });
        }

        const encryptedPassword = await bcrypt.hash(password, 10);

        let verifierStatus;
        if (userType === 'Owner') {
            verifierStatus = 'isOwner';
        } else if (userType === 'User') {
            verifierStatus = 'NotVerified';
        } else if (userType === 'Admin') {
            verifierStatus = 'NotVerified';
        } else {
            return res.status(400).json({ message: "Invalid userType" });
        }

        const newUser = await User.create({ firstName, lastName, phoneNumber, emailId, password: encryptedPassword, otp, userType, verifierStatus });
        return res.status(200).json({
            message: "User created successfully", newUser
        });
    } catch (error) {
        console.error("Error creating user", error);
        return res.status(500).json({
            message: "Error creating user",
            error
        });
    }
}

const loginUser = async (req, res) => {
    try {
        const { emailId, password, userType } = req.body;

        const user = await User.findOne({ where: { emailId } });

        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }


        const isPasswordMatch = await bcrypt.compare(password, user.password);
        const token = jwt.sign(
            {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                emailId: user.emailId,
                userType: user.userType,
                verifierStatus: user.verifierStatus

            },
            'shhhh', // Secret key (store securely)
            { expiresIn: '2h' }
        );

        if (user.isBlocked) {
            return res.status(403).json({ message: "User is blocked" });
        }

        const cookieOptions = {
            expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            httpOnly: true
        };

        if (userType === 'User') {
            if (user.userType === 'User' || user.userType === 'Verifier') {
                if (isPasswordMatch) {
                    user.token = token;
                    await user.save();
                    user.password = undefined;
                    return res.status(200).cookie("token", token, cookieOptions).json({
                        message: "login successfully!!!",
                        token,
                        user: {
                            id: user.id,
                            firstName: user.firstName,
                            lastName: user.lastName,
                            emailId: user.emailId,
                            userType: user.userType
                        }
                    });
                } else {
                    return res.status(401).json({ message: "wrong password" });
                }
            } else {
                return res.status(400).json({ message: "The Credentials are not for User/Verifier!!!" });
            }
        }

        if (userType === 'Owner') {
            if (user.userType === 'Owner') {
                if (isPasswordMatch) {
                    user.token = token;
                    await user.save();
                    user.password = undefined;
                    return res.status(200).cookie("token", token, cookieOptions).json({
                        message: "login successfully!!!",
                        token,
                        user: {
                            id: user.id,
                            firstName: user.firstName,
                            lastName: user.lastName,
                            emailId: user.emailId,
                            userType: user.userType
                        }
                    });
                } else {
                    return res.status(401).json({ message: "wrong password" });
                }
            } else {
                return res.status(400).json({ message: "The Credentials are not for Owner!!!" });
            }
        }

        if (userType === 'Admin') {
            if (user.userType === 'Admin') {
                if (isPasswordMatch) {
                    user.token = token;
                    await user.save();
                    user.password = undefined;
                    return res.status(200).cookie("token", token, cookieOptions).json({
                        message: "login successfully!!!",
                        token,
                        user: {
                            id: user.id,
                            firstName: user.firstName,
                            lastName: user.lastName,
                            emailId: user.emailId,
                            userType: user.userType
                        }
                    });
                } else {
                    return res.status(401).json({ message: "wrong password" });
                }
            } else {
                return res.status(400).json({ message: "The Credentials are not for Owner!!!" });
            }
        }

    } catch (error) {
        console.error("internal server error", error);
        return res.status(500).json({
            message: "internal server error",
            error
        });
    }
};

const updateUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, phoneNumber, emailId, password, userType } = req.body;

        // Check if the user exists
        const user = await User.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        // Check if the email is provided and validate it
        if (emailId) {
            // Check if the new email already exists (and ensure it's not the same user's current email)
            const existingUser = await User.findOne({ where: { emailId } });
            if (existingUser && existingUser.id !== id) {
                return res.status(409).json({ message: 'Email already exists.' });
            }
            user.emailId = emailId; // Update the email only if provided
        }

        // Update fields only if they are provided
        if (firstName) user.firstName = firstName;
        if (lastName) user.lastName = lastName;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (userType) user.userType = userType;

        // Hash the password if it has been updated
        if (password) {
            user.password = await bcrypt.hash(password, 10);
        }

        // Generate a new token with updated user details
        const token = jwt.sign(
            {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                emailId: user.emailId,
                userType: user.userType,
                verifierStatus: user.verifierStatus,

            },
            'shhhh', // Secret key (store securely)
            { expiresIn: '2h' }
        );

        const cookieOptions = {
            expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            httpOnly: true
        };

        // Save the token in the database
        user.token = token;

        // Save the updated user
        await user.save();


        return res.status(200).cookie("token", token, cookieOptions).json({
            message: "User updated successfully.",
            token,
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                emailId: user.emailId,
                userType: user.userType
            }
        });
    } catch (error) {
        return res.status(500).json({ message: 'Error updating user.', error });
    }
};

const changePasswordByEmail = async (req, res) => {
    const { email, newPassword } = req.body;
    try {
        const user = await User.findOne({ where: { emailId: email } });

        const newPasswordHash = await bcrypt.hash(newPassword, 10);
        user.password = newPasswordHash;

        await user.save();

        return res.status(200).json({ message: 'Password updated successfully.' });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error updating password.', error });
    }

};

const requestToSwitchToVerifier = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findOne({ where: { id } });

        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        if (user.userType === 'Owner') {
            return res.status(403).json({ message: 'You cannot be converted to Verifier as you are owner' });
        }

        user.verifierStatus = 'Requested';
        await user.save();

        // Generate a new token with updated verifierStatus
        const updatedTokenPayload = {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            emailId: user.emailId,
            userType: user.userType,
            verifierStatus: user.verifierStatus,
        };

        const newToken = jwt.sign(updatedTokenPayload, 'shhhh', { expiresIn: "2h" });

        // Replace cookie with new token
        res.cookie("token", newToken, {
            httpOnly: true,
            secure: false, // only for development
            sameSite: "lax", // less strict for cross-origin testing
            maxAge: 3 * 24 * 60 * 60 * 1000
        });


        console.log(newToken);

        return res.status(200).json({
            message: "User Role switch requested",
            token: newToken,
            verifierStatus: user.verifierStatus
        });

    } catch (error) {
        console.log('Error requesting role switch.', error);
        return res.status(500).json({ message: 'Error requesting role switch.', error });
    }
};

const confirmSwitchToVerifier = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        };
        if (user.userType === 'Owner') {
            return res.status(403).json({ message: 'You cannot be converted to Verifier as you are owner' });
        };

        user.verifierStatus = 'IsVerifier';
        user.userType = 'Verifier';

        await user.save();

        return res.status(200).json({
            message: "User Role switched to Verifier Successfully",
            verifierStatus: user.verifierStatus,
            userType: user.userType
        });
    } catch (error) {
        console.log('Error switching role.', error);
        return res.status(500).json({ message: 'Error switching role.', error });
    }
};

const likeProperty = async (req, res) => {
    const { propId, userId } = req.body;

    try {
        const user = await User.findOne({ where: { id: userId } });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        const property = await Property.findOne({ where: { id: propId } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }

        const likedProperties = Array.isArray(user.likedProperties)
            ? user.likedProperties
            : [];

        if (!likedProperties.includes(propId)) {
            const updatedLikedProperties = [...likedProperties, propId];
            await user.update({ likedProperties: updatedLikedProperties });
        }

        return res.status(200).json({
            message: 'Property liked successfully.',
            likedProperties: user.likedProperties,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error.', error: error.message });
    }
};


const unLikeProperty = async (req, res) => {
    const { propId, userId } = req.body;

    try {
        const user = await User.findOne({ where: { id: userId } });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        const property = await Property.findOne({ where: { id: propId } });
        if (!property) {
            return res.status(404).json({ message: 'Property not found.' });
        }

        let likedProperties = Array.isArray(user.likedProperties) ? user.likedProperties : [];

        if (likedProperties.includes(propId)) {
            likedProperties = likedProperties.filter(id => id !== propId);
            user.likedProperties = likedProperties;
            await user.save();
        } else {
            return res.status(404).json({ message: 'You have not liked the property' });
        }

        return res.status(200).json({ message: 'Property unliked successfully.', likedProperties });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error.', error: error.message });
    }
};


const getAllTheRequests = async (req, res) => {
    try {
        const users = await User.findAll({ where: { verifierStatus: 'Requested' } });
        return res.status(200).json(users);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error.', error: error.message });
    }
};

const sendEmailRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.isEmailSent = true;

        try {
            await user.save();
            return res.status(200).json(user);
        } catch (saveError) {
            console.error("Save error:", saveError);
            return res.status(500).json({
                message: "Error saving the user",
                error: saveError
            });
        }

    } catch (error) {
        return res.status(500).json({
            message: "Error retrieving the user",
            error
        });
    }
};


const rejectSwitchToVerifier = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        };
        if (user.userType === 'Owner') {
            return res.status(403).json({ message: 'You cannot be converted to Verifier as you are owner' });
        };

        user.verifierStatus = 'NotVerified';
        user.userType = 'User';
        user.isEmailSent = false;

        await user.save();

        return res.status(200).json({
            message: "User Role switch to Verifier rejected Successfully",
            verifierStatus: user.verifierStatus,
            userType: user.userType,
            isEmailSent: user.isEmailSent
        });
    } catch (error) {
        console.log('Error rejecting switching role.', error);
        return res.status(500).json({ message: 'Error rejecting switching role.', error });
    }
};

const blockUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        };
        if (user.isBlocked) {
            return res.status(403).json({ message: 'User is already blocked.' });
        }
        user.isBlocked = true;
        await user.save();
        return res.status(200).json({ message: 'User blocked successfully.' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error blocking user.', error });
    }
};

const unBlockUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        };
        if (!user.isBlocked) {
            return res.status(403).json({ message: 'User is not blocked.' });
        }
        user.isBlocked = false;
        await user.save();
        return res.status(200).json({ message: 'User unblocked successfully.' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error unblocking user.', error });
    }
};

const getAllVerifiers = async (req, res) => {
    try {
        const verifiers = await User.findAll({
            where: {
                userType : 'Verifier'
            }
        });
        return res.status(200).json(verifiers);
    } catch (error) {
        return res.status(500).json({
            message: "Error getting verifiers",
            error
        });
    }
}











module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    loginUser,
    updateUserById,
    changePasswordByEmail,
    requestToSwitchToVerifier,
    confirmSwitchToVerifier,
    likeProperty,
    unLikeProperty,
    getAllTheRequests,
    sendEmailRequest,
    rejectSwitchToVerifier,
    blockUser,
    unBlockUser,
    getAllVerifiers
}