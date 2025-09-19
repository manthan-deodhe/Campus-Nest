import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { getAllProperties } from '../Services/PropertyService';
import { getMediaForProperty } from '../Services/MediaService';
import {
    Card,
    CardBody,
    Stack,
    Heading,
    Text,
    Button,
    useToast,
    SimpleGrid,
    Flex,
    Spacer,
    useDisclosure,
    Tooltip,
    IconButton
} from '@chakra-ui/react';
import ViewPropertyDrawer from './ViewPropertyDrawer';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import PropertyCarousel from './PropertyCarousel';
import { blockProperty, unBlockProperty } from '../Services/PropertyService';
import { MdBlock } from "react-icons/md";
import { GoVerified } from "react-icons/go";


const AdminDashboard = () => {
    const [properties, setProperties] = useState([]);
    const [userId, setUserId] = useState(null);
    const [selectedProperty, setSelectedProperty] = useState(null);
    const {
        isOpen: isDetailsOpen,
        onOpen: onDetailsOpen,
        onClose: onDetailsClose
    } = useDisclosure();

    const toast = useToast();
    const cookies = useMemo(() => new Cookies(), []);



    const handleBlockProperty = async (propId) => {
        try {
            await blockProperty(propId);

            toast({
                title: "Property liked successfully.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });

            // Update the user state to include the liked property
            // setUser(prevUser => ({
            //     ...prevUser,
            //     likedProperties: [...prevUser.likedProperties, propId], // Add the liked property ID
            // }));

            fetchProperties(); // Fetch updated properties
        } catch (error) {
            console.error('Error liking the property:', error);
            toast({
                title: "Error liking the property.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } finally {
            onDetailsClose();
        }
    };

    const handleUnblockProperty = async (propId) => {
        try {
            await unBlockProperty(propId);

            toast({
                title: "Property unliked successfully.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });

            // Update the user state to remove the unliked property
            // setUser(prevUser => ({
            //     ...prevUser,
            //     likedProperties: prevUser.likedProperties.filter(id => id !== propId), // Remove the unliked property ID
            // }));

            fetchProperties(); // Fetch updated properties
        } catch (error) {
            console.error('Error unliking the property:', error);
            toast({
                title: "Error unliking the property.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } finally {
            onDetailsClose();
        }
    };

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

    const fetchProperties = useCallback(async () => {
        if (!userId) {
            console.error('User ID is not available');
            return;
        }

        try {
            const response = await getAllProperties();

            if (response && response.data) {
                const propertiesWithImages = await Promise.all(response.data.map(async (property) => {
                    try {
                        const mediaResponse = await getMediaForProperty(property.id);

                        return {
                            ...property,
                            images: mediaResponse?.data || [],
                        };
                    } catch (mediaError) {
                        console.error('Error fetching media for property:', mediaError);
                        return {
                            ...property,
                            images: [],
                        };
                    }
                }));
                setProperties(propertiesWithImages);
            } else {
                throw new Error('Unexpected response format');
            }
        } catch (error) {
            console.error('Fetch Properties Error:', error);
            toast({
                title: "Error fetching properties.",
                description: "Unable to fetch properties. Please try again.",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    }, [toast, userId]);

    useEffect(() => {
        if (userId) {
            fetchProperties();
        }
    }, [userId, fetchProperties]);

    const handleViewProperty = (property) => {
        setSelectedProperty(property);
        onDetailsOpen();
    };

    return (
        <>
            <Flex mb={4}>
                <Heading as='h2' size='xl' pl={3} color='#271b25'>
                    Admin Dashboard
                </Heading>
                <Spacer />
            </Flex>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing="5">
                {properties.map((property) => (
                    <Card key={property.id} overflowY="auto">
                        <CardBody>
                            <PropertyCarousel propertyId={property.id} images={property.images} />
                            <Stack mt="4" spacing="1">
                                <Heading size="lg">{property.propertyName}</Heading>
                                <Flex align="center" justify="space-between" color="blue.600" fontSize="xl">
                                    <Text>₹{property.rent}/Month</Text>
                                    {property.isBlocked ? (
                                        <Tooltip label="Unblock the Property" hasArrow placement="top">
                                            <IconButton
                                                icon={<GoVerified size={30} />}
                                                variant="ghost"
                                                aria-label="Unblock"
                                                _hover={{
                                                    bg: "green",
                                                    color: "#FFFFFF",
                                                }}
                                                color="green"
                                                borderRadius="full"
                                                onClick={() => handleUnblockProperty(property.id)}
                                                size="sm"
                                            />
                                        </Tooltip>
                                    ) : (
                                        <Tooltip label="Block the Property" hasArrow placement="top">
                                            <IconButton
                                                icon={<MdBlock size={30} />}
                                                variant="ghost"
                                                aria-label="Block"
                                                _hover={{
                                                    bg: "red",
                                                    color: "#FFFFFF",
                                                }}
                                                color="red"
                                                borderRadius="full"
                                                onClick={() => handleBlockProperty(property.id)}
                                                size="sm"
                                            />
                                        </Tooltip>
                                    )}
                                </Flex>

                                <Button variant="solid" colorScheme="blue" onClick={() => handleViewProperty(property)}>
                                    View Property
                                </Button>
                            </Stack>
                        </CardBody>
                    </Card>
                ))}
            </SimpleGrid>

            <ViewPropertyDrawer
                isOpen={isDetailsOpen}
                onClose={onDetailsClose}
                property={selectedProperty}
                onPropertyUpdated={fetchProperties}
                allowEdit={false}
                onlyView={true}
            />

        </>
    );
};

export default AdminDashboard;
