import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { getAllUnblockedAndAvailableProperties } from '../Services/PropertyService';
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
} from '@chakra-ui/react';
import ViewPropertyDrawer from './ViewPropertyDrawer';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import PropertyCarousel from './PropertyCarousel';



const VerifierDashboard = () => {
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
            const response = await getAllUnblockedAndAvailableProperties();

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
                    Verifier Dashboard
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
                                </Flex>

                                <Button variant="solid" colorScheme="blue" onClick={() => handleViewProperty(property)}>
                                    Rate Property
                                </Button>
                                {property.isVerified && (
                                    <Text color="green" fontSize="lg" textAlign="end">
                                        **Verified
                                    </Text>
                                )}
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
                isVerifier={true}
            />

        </>
    );
};

export default VerifierDashboard;
