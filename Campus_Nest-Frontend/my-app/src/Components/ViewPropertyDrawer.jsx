import React, { useEffect, useState } from 'react';
import {
    Drawer,
    DrawerOverlay,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
    DrawerFooter,
    Tooltip,
    Stack,
    FormControl,
    FormLabel,
    Input,
    RadioGroup,
    Radio,
    HStack,
    InputGroup,
    InputRightAddon,
    Button,
    Heading,
    useToast,
    Flex,
    Spacer,
    IconButton,
    useDisclosure
} from '@chakra-ui/react';
import { updatePropertyById, } from '../Services/PropertyService';
import MediaUploader from './MediaUploader';
import { IoMdHeartDislike, IoMdHeart } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import OwnerContactInfoModal from './OwnerContactInfoModal';
import RatingsModal from './RatingsModal';




const ViewPropertyDrawer = ({ isOpen, onClose, property, onPropertyUpdated, allowEdit, isLiked, handleLikeProperty, handleUnLikeProperty, onlyView, isVerifier }) => {
    const [formData, setFormData] = useState({});
    const toast = useToast();

    const {
        isOpen: isContactInfoOpen,
        onOpen: onContactInfoOpen,
        onClose: onContactInfoClose,
    } = useDisclosure();

    const {
        isOpen: isRatingsOpen,
        onOpen: onRatingsOpen,
        onClose: onRatingsClose,
    } = useDisclosure();


    useEffect(() => {
        if (property?.id && isOpen) {
            setFormData({ ...property });
        }
    }, [property, isOpen]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRadioChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };


    const handleUpdate = async () => {
        try {
            await updatePropertyById(formData);

            // Trigger re-fetch of properties from the parent
            if (onPropertyUpdated) {
                onPropertyUpdated();
            }

            toast({
                title: "Property updated successfully.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });

            onClose();
        } catch (error) {
            console.error('Error updating property:', error);
            toast({
                title: "Error updating property.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        }
    };

    const handleLocationView = () => {
        const latitude = property.propertyLocation.latitude;
        const longitude = property.propertyLocation.longitude;

        const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
        window.open(url, '_blank');

    }



    if (!property) return null;

    return (
        <>
            <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="lg">
                <DrawerOverlay />
                <DrawerContent>
                    <DrawerHeader color="white" bgColor="black">
                        <Flex align="center">
                            <Heading fontSize="3xl">
                                {allowEdit ? 'Update Property Details' : 'View Property Details'}
                            </Heading>
                            <Spacer />
                            {!allowEdit && !onlyView && (
                                <Tooltip
                                    label={isLiked ? "Dislike Property" : "Like Property"}
                                    hasArrow
                                    placement="top"
                                >
                                    <IconButton
                                        icon={isLiked ? <IoMdHeartDislike size={30} /> : <IoMdHeart size={30} />}
                                        variant="ghost"
                                        aria-label={isLiked ? "Dislike" : "Like"}
                                        _hover={{ bg: "#FF69B4", color: "#FFFFFF" }}
                                        color="#FF69B4"
                                        borderRadius="full"
                                        onClick={isLiked ? handleUnLikeProperty : handleLikeProperty}
                                        size="lg"
                                    />
                                </Tooltip>
                            )}


                        </Flex>
                    </DrawerHeader>


                    <DrawerBody>
                        <Stack spacing={6}>

                            {/* Property Name */}
                            <FormControl>
                                <FormLabel fontWeight="bold">Property Name</FormLabel>
                                <Input
                                    name="propertyName"
                                    value={formData.propertyName || ''}
                                    onChange={handleInputChange}
                                    isReadOnly={!allowEdit}
                                />

                            </FormControl>

                            {/* Property Type */}
                            <FormControl>
                                <FormLabel fontWeight="bold">Property Type</FormLabel>
                                <RadioGroup
                                    value={formData.propertyType}
                                    onChange={(value) => handleRadioChange('propertyType', value)}
                                    isDisabled={!allowEdit}

                                >
                                    <HStack spacing="24px">
                                        <Radio value="Hostel">Hostel</Radio>
                                        <Radio value="PG">PG</Radio>
                                        <Radio value="Flat">Flat</Radio>
                                    </HStack>
                                </RadioGroup>
                            </FormControl>

                            {/* Capacity */}
                            <FormControl>
                                <FormLabel fontWeight="bold">{formData.propertyType === "Flat" ? "BHK Type" : "Sharing Type"}</FormLabel>
                                <RadioGroup
                                    value={formData.capacity}
                                    onChange={(value) => handleRadioChange('capacity', value)}
                                    isDisabled={!allowEdit}
                                >
                                    <HStack spacing="24px">
                                        {formData.propertyType === "Flat" ? (
                                            <>
                                                <Radio value="1BHK">1 BHK</Radio>
                                                <Radio value="2BHK">2 BHK</Radio>
                                                <Radio value="3BHK">3 BHK</Radio>
                                                <Radio value="3+BHK">3+ BHK</Radio>
                                            </>
                                        ) : (
                                            <>
                                                <Radio value="Single">Single</Radio>
                                                <Radio value="Double">Double Sharing</Radio>
                                                <Radio value="Triple">Triple Sharing</Radio>
                                            </>
                                        )}
                                    </HStack>
                                </RadioGroup>
                            </FormControl>

                            {/* Rent */}
                            <FormControl>
                                <FormLabel fontWeight="bold">Rent</FormLabel>
                                <InputGroup>
                                    <Input
                                        type="number"
                                        name="rent"
                                        value={formData.rent || ''}
                                        onChange={handleInputChange}
                                        isReadOnly={!allowEdit}
                                    />
                                    <InputRightAddon>/Month</InputRightAddon>
                                </InputGroup>
                            </FormControl>

                            <Button
                                leftIcon={<FaLocationDot size={22} />}
                                colorScheme='black'
                                variant='outline'
                                onClick={handleLocationView}
                                _hover={{
                                    bg: 'black',
                                    color: 'white',
                                }}
                                width={'30%'}
                            >
                                View Location
                            </Button>

                            {/* Address */}
                            <FormControl>
                                <FormLabel fontWeight="bold">Address</FormLabel>
                                <Input
                                    name="propertyAddress"
                                    value={formData.propertyAddress || ''}
                                    onChange={handleInputChange}
                                    isReadOnly={!allowEdit}
                                />
                            </FormControl>


                            <MediaUploader
                                propId={property.id}
                                allowEdit={allowEdit}
                            />

                        </Stack>
                    </DrawerBody>

                    <DrawerFooter>
                        <Flex w="100%" justifyContent="space-between" alignItems="center">
                            {/* Always on the left */}
                            <Button
                                colorScheme="black"
                                variant="outline"
                                _hover={{ bg: 'black', color: 'white' }}
                                onClick={onRatingsOpen}
                                isDisabled={!property.isVerified && !isVerifier}
                            >
                                {
                                    property.isVerified
                                        ? 'Property Ratings'
                                        : isVerifier
                                            ? 'Rate The Property'
                                            : 'Property Not Verified'
                                }
                            </Button>


                            {/* Right side buttons */}
                            <Flex gap={3}>
                                {allowEdit ? (
                                    <Button
                                        colorScheme="black"
                                        variant="outline"
                                        _hover={{ bg: 'black', color: 'white' }}
                                        onClick={handleUpdate}
                                    >
                                        Update Property
                                    </Button>
                                ) : (
                                    <Button
                                        colorScheme="black"
                                        variant="outline"
                                        _hover={{ bg: 'black', color: 'white' }}
                                        onClick={onContactInfoOpen}
                                    >
                                        Contact Information
                                    </Button>
                                )}
                                <Button colorScheme="red" variant="solid" onClick={onClose}>
                                    Close
                                </Button>
                            </Flex>
                        </Flex>
                    </DrawerFooter>

                </DrawerContent>
            </Drawer>

            <OwnerContactInfoModal
                isOpen={isContactInfoOpen}
                onClose={onContactInfoClose}
                userId={property.ownerId}
                property={property}
            />

            <RatingsModal
                isOpen={isRatingsOpen}
                onClose={onRatingsClose}
                isVerifier={isVerifier}
                isPropertyVerified={property.isVerified}
                property={property}
            />

        </>
    );
};

export default ViewPropertyDrawer;
