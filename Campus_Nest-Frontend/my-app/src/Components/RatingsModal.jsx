import React, { useState, useEffect, useMemo } from 'react';
import {
    Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter,
    ModalBody, ModalCloseButton, Button, VStack, HStack, Text, useToast
} from '@chakra-ui/react';
import Rating from './Rating';
import { createEntry, getAllRatingsOfTheProperty } from '../Services/RatingService';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';

const criteria = [
    { key: "legalDocumentation", label: "Legal Documentation" },
    { key: "propertyLocationAccuracy", label: "Property Location Accuracy" },
    { key: "buildingStructuralCondition", label: "Building Structural Condition" },
    { key: "interiorCondition", label: "Interior Condition" },
    { key: "plumbingAndSanitation", label: "Plumbing & Sanitation" },
    { key: "waterSupplyAvailabilityAndQuality", label: "Water Supply & Quality" },
    { key: "electricalSetup", label: "Electrical Setup" },
    { key: "fireSafetyMeasures", label: "Fire Safety Measures" },
    { key: "securityFeatures", label: "Security Features" },
    { key: "liftCondition", label: "Lift Condition" },
    { key: "parkingFacility", label: "Parking Facility" },
    { key: "ventilationAndNaturalLight", label: "Ventilation & Natural Light" },
    { key: "noiseLevels", label: "Noise Levels" },
    { key: "furnishingAndAppliancesCondition", label: "Furnishing & Appliances" },
    { key: "amenitiesAvailability", label: "Amenities Availability" },
    { key: "mobileNetworkCoverage", label: "Mobile Network Coverage" },
    { key: "broadbandInternetAccess", label: "Broadband/Internet Access" },
    { key: "wasteManagementSystem", label: "Waste Management System" },
    { key: "pestControlEvidence", label: "Pest Control Evidence" },
    { key: "photoDocumentation", label: "Photo Documentation" }
];

const initialRatings = Object.fromEntries(criteria.map(item => [item.key, 0]));


const RatingsModal = ({ isOpen, onClose, isVerifier, isPropertyVerified, property }) => {


    const [userId, setUserId] = useState(null);
    const [ratings, setRatings] = useState({});
    const toast = useToast();
    const cookies = useMemo(() => new Cookies(), []);


    useEffect(() => {
        const token = cookies.get('token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                if (decodedToken?.id) {
                    setUserId(decodedToken.id);
                }
            } catch (error) {
                console.error('Failed to decode token:', error);
            }
        }
    }, [cookies]);

    useEffect(() => {
        if (isOpen) {
            if (isPropertyVerified) {
                // Fetch existing ratings for verified property
                getAllRatingsOfTheProperty(property.id)
                    .then(response => {
                        setRatings({ ...initialRatings, ...response.data.ratings });
                    })
                    .catch(error => {
                        console.error("Failed to fetch ratings:", error);
                        setRatings(initialRatings);
                    });
            } else {
                // For unverified property, initialize with zero
                setRatings(initialRatings);
            }
        }
    }, [isOpen, isPropertyVerified, property]);

    const handleRatingChange = (key, value) => {
        setRatings(prev => ({ ...prev, [key]: value }));
    };

    const resetForm = () => {
        setRatings(initialRatings);
    };

    const onConfirm = async () => {
        const entry = {
            verifierId: userId,
            propertyId: property.id,
            ratings
        };
        try {
            await createEntry(entry);
            toast({
                title: "Successfully rated the property",
                description: "Successfully created Entry",
                status: "success",
                duration: 5000,
                isClosable: true,
            });
        } catch (error) {
            console.error('Error Creating Entry:', error);
            toast({
                title: "Error Creating Entry.",
                description: "Unable to create entry. Please try again.",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        } finally {
            window.location.reload();
            resetForm();
            onClose();
        }
    };

    const handleCancel = () => {
        resetForm();
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleCancel} size="xl" scrollBehavior="inside">
            <ModalOverlay />
            <ModalContent>
                <ModalHeader>Property Ratings</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <VStack spacing={4} align="stretch">
                        {criteria.map(({ key, label }) => (
                            <HStack key={key} justify="space-between">
                                <Text w="50%">{label}</Text>
                                <Rating
                                    value={ratings[key] || 0}
                                    onClick={isPropertyVerified && !isVerifier ? null : (val) => handleRatingChange(key, val)}
                                    isDisabled={(isPropertyVerified && !isVerifier) || (isPropertyVerified && isVerifier) || (!isPropertyVerified && !isVerifier)}
                                />
                            </HStack>
                        ))}
                    </VStack>
                </ModalBody>
                <ModalFooter>
                    {!isPropertyVerified && (
                        <Button colorScheme="red" mr={3} onClick={onConfirm}>
                            Confirm
                        </Button>
                    )}

                    <Button variant="ghost" onClick={handleCancel}>
                        Cancel
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default RatingsModal;
