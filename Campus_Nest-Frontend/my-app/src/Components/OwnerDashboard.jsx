import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { getAllPropertiesByOwnerId, markPropertyAvailable, markPropertyUnavailable } from '../Services/PropertyService';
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
  IconButton,
  Center,
  Box
} from '@chakra-ui/react';
import { IoIosAddCircleOutline } from "react-icons/io";
import AddPropertyDrawer from './AddPropertyDrawer';
import ViewPropertyDrawer from './ViewPropertyDrawer';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import PropertyCarousel from './PropertyCarousel';
import { SiTicktick } from "react-icons/si";
import { MdBlock } from "react-icons/md";


const OwnerDashboard = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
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
      const response = await getAllPropertiesByOwnerId(userId);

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

  const handleMarkAvailableProperty = async (propId) => {
    try {
      await markPropertyAvailable(propId);

      toast({
        title: "Property liked successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });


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

  const handleMarkUnAvailableProperty = async (propId) => {
    try {
      await markPropertyUnavailable(propId);

      toast({
        title: "Property unliked successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });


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

  return (
    <>
      <Flex mb={4}>
        <Heading as='h2' size='xl' pl={3} color='#271b25'>
          My Properties
        </Heading>
        <Spacer />
        <Button
          leftIcon={<IoIosAddCircleOutline size={22} />}
          colorScheme='black'
          variant='outline'
          onClick={onOpen}
          _hover={{ bg: 'black', color: 'white' }}
        >
          Add Property
        </Button>
      </Flex>

      <AddPropertyDrawer
        isOpen={isOpen}
        onClose={onClose}
        onPropertyAdded={fetchProperties}
      />

      {properties.length === 0 ? (
        (
          <Center py={10} flexDirection="column" textAlign="center">
            <Box fontSize="7xl" mb={4} color="gray.400">
              🏚️
            </Box>
            <Heading size="xl" mb={2} color="gray.600">
              No Properties Found
            </Heading>
          </Center>
        )) : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing="5">
          {properties.map((property) => (
            <Card key={property.id} overflowY="auto">
              <CardBody>
                <PropertyCarousel propertyId={property.id} images={property.images} />
                <Stack mt="4" spacing="1">
                  <Heading size="lg">{property.propertyName}</Heading>
                  <Flex align="center" justify="space-between">
                    <Text color="blue.600" fontSize="xl">
                      ₹{property.rent}/Month
                    </Text>

                    <Tooltip
                      label={
                        property.isAvailable
                          ? "Mark Property Unavailable"
                          : "Mark Property Available"
                      }
                      hasArrow
                      placement="top"
                    >
                      <IconButton
                        icon={
                          property.isAvailable ? (
                            <MdBlock size={20} />
                          ) : (
                            <SiTicktick size={20} />
                          )
                        }
                        variant="ghost"
                        aria-label="Toggle Availability"
                        _hover={{
                          bg: property.isAvailable ? "red.500" : "green.500",
                          color: "#FFFFFF",
                        }}
                        colorScheme={property.isAvailable ? "red" : "green"}
                        borderRadius="full"
                        onClick={() =>
                          property.isAvailable
                            ? handleMarkUnAvailableProperty(property.id)
                            : handleMarkAvailableProperty(property.id)
                        }
                        size="md"
                      />
                    </Tooltip>
                  </Flex>

                  <Button
                    variant="solid"
                    colorScheme="blue"
                    onClick={() => handleViewProperty(property)}
                  >
                    View Property
                  </Button>

                  {property.isBlocked && (
                    <Text color="red" fontSize="md" textAlign="end">
                      **Blocked
                    </Text>
                  )}
                </Stack>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      )}



      <ViewPropertyDrawer
        isOpen={isDetailsOpen}
        onClose={onDetailsClose}
        property={selectedProperty}
        onPropertyUpdated={fetchProperties}
        allowEdit={true}
        onlyView={false}
      />

    </>
  );
};

export default OwnerDashboard;
