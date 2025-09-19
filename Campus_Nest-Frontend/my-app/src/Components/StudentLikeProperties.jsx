import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { getAllLikedPropertiesByUserId } from '../Services/PropertyService';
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
import ViewPropertyDrawer from './ViewPropertyDrawer';
import PropertyCarousel from './PropertyCarousel';
import { IoMdHeartDislike, IoMdHeart } from "react-icons/io";
import { getUser, likeProperty, unLikeProperty } from '../Services/UserService';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import Rating from './Rating';




const StudentLikeProperties = () => {
  const [properties, setProperties] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isSelectedPropLiked, setSelectedPropLiked] = useState(false);
  const [user, setUser] = useState(null);
  const [userId, setUserId] = useState();
  const {
    isOpen: isDetailsOpen,
    onOpen: onDetailsOpen,
    onClose: onDetailsClose
  } = useDisclosure();

  const toast = useToast();
  const cookies = useMemo(() => new Cookies(), []);



  const fetchProperties = useCallback(async () => {

    try {
      const response = await getAllLikedPropertiesByUserId(userId);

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
    const token = cookies.get('token');
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        const userId = decodedToken?.id;
        setUserId(parseInt(userId));
        if (userId) {
          const fetchUser = async () => {
            try {
              const response = await getUser(userId);
              setUser(response.data);
            } catch (error) {
              console.error('Failed to fetch user:', error);
            }
          };
          fetchUser();
        }
      } catch (error) {
        console.error('Failed to decode token:', error);
      }
    }
  }, [cookies]);

  useEffect(() => {
    if (userId) {
      fetchProperties();
    }
  }, [fetchProperties, userId]);


  const handleViewProperty = (property) => {
    setSelectedProperty(property);
    const isLiked = user?.likedProperties?.includes(property.id);
    setSelectedPropLiked(isLiked);
    console.log(isLiked);

    onDetailsOpen();
  };


  const handleLikeProperty = async (propId, userId) => {
    try {
      await likeProperty({ propId, userId });

      toast({
        title: "Property liked successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      // Update the user state to include the liked property
      setUser(prevUser => ({
        ...prevUser,
        likedProperties: [...prevUser?.likedProperties, propId], // Add the liked property ID
      }));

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

  const handleUnLikeProperty = async (propId, userId) => {
    try {
      await unLikeProperty({ propId, userId });

      toast({
        title: "Property unliked successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      // Update the user state to remove the unliked property
      setUser(prevUser => ({
        ...prevUser,
        likedProperties: prevUser?.likedProperties.filter(id => id !== propId), // Remove the unliked property ID
      }));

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
      <Flex mb={4} align="center">
        <Heading as='h2' size='xl' pl={3} color='#271b25'>
          Liked Properties
        </Heading>
        <Spacer />
      </Flex>


      {properties.length === 0 ?
        (
          <Center py={10} flexDirection="column" textAlign="center">
            <Box fontSize="7xl" mb={4} color="gray.400">
              ❤️
            </Box>
            <Heading size="xl" mb={2} color="gray.600">
              No Liked Properties Found
            </Heading>
          </Center>
        ) : (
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
                      {property.isVerified && (
                        <Rating value={property.rating} />
                      )}

                      {!user || !user.likedProperties.includes(property.id) ? (
                        <Tooltip label="Like Property" hasArrow placement="top">
                          <IconButton
                            icon={<IoMdHeart size={20} />}
                            variant="ghost"
                            aria-label="Like"
                            _hover={{
                              bg: "#FF69B4",
                              color: "#FFFFFF",
                            }}
                            color="#FF69B4"
                            borderRadius="full"
                            onClick={() => handleLikeProperty(property.id, user.id)}
                            size="md"
                          />
                        </Tooltip>
                      ) : (
                        <Tooltip label="Dislike Property" hasArrow placement="top">
                          <IconButton
                            icon={<IoMdHeartDislike size={20} />}
                            variant="ghost"
                            aria-label="Dislike"
                            _hover={{
                              bg: "#FF69B4",
                              color: "#FFFFFF",
                            }}
                            color="#FF69B4"
                            borderRadius="full"
                            onClick={() => handleUnLikeProperty(property.id, user.id)}
                            size="md"
                          />
                        </Tooltip>
                      )}

                    </Flex>

                    <Button variant="solid" colorScheme="blue" onClick={() => handleViewProperty(property)}>
                      View Property
                    </Button>
                    {!property.isVerified && (
                      <Text color="red" fontSize="md" textAlign="end">
                        **Not Verified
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
        allowEdit={false}
        isLiked={isSelectedPropLiked}
        handleLikeProperty={() => { handleLikeProperty(selectedProperty.id, user.id) }}
        handleUnLikeProperty={() => { handleUnLikeProperty(selectedProperty.id, user.id) }}
        onlyView={false}
      />

    </>
  );
};

export default StudentLikeProperties;
