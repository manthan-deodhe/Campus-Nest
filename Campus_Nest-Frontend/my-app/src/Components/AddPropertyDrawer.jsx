import React, { useState, useEffect, useMemo, useCallback } from 'react'
import {
    Drawer,
    DrawerBody,
    DrawerHeader,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
    Heading,
    FormControl,
    FormLabel,
    Input,
    Radio,
    RadioGroup,
    HStack,
    SimpleGrid,
    InputRightAddon,
    InputGroup,
    useToast,
    DrawerFooter,
    Stack,
    Button,
    useDisclosure,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    Text,
    Box,
    Image,
    Icon,

} from '@chakra-ui/react';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import { createNewProperty } from '../Services/PropertyService';
import { FaLocationDot } from "react-icons/fa6";
import { AiFillFileAdd } from "react-icons/ai";
import AddLocationModal from './AddLocationModal';
import AddMediaModal from './AddMediaModal';
import { createMedia } from "../Services/MediaService";
import { TiTick } from 'react-icons/ti';
import { FaTimesCircle, FaPlayCircle } from 'react-icons/fa';
import ViewImageModal from './ViewImageModal';
import ViewVideoModal from './ViewVideoModal';
import playIcon from '../Assets/sample-image.png';


const AddPropertyDrawer = ({ isOpen, onClose, onPropertyAdded }) => {
    const [propertyName, setPropertyName] = useState('');
    const [ownerId, setOwnerId] = useState('');
    const [propertyLocation, setPropertyLocation] = useState();
    const [propertyType, setPropertyType] = useState('Flat');
    const [capacity, setCapacity] = useState('');
    const [rent, setRent] = useState('');
    const [mediaFiles, setMediaFiles] = useState([]);
    const [currLocation, setCurrLocation] = useState();
    const [currAddress, setCurrAddress] = useState('');
    const [propertyAddress, setPropertyAddress] = useState('');
    const [selectedMedia, setSelectedMedia] = useState(null);
    const [isImageModalOpen, setImageModalOpen] = useState(false);
    const [isVideoModalOpen, setVideoModalOpen] = useState(false);
    const [mediaToShow, setMediaToShow] = useState([]);

    const {
        isOpen: isMediaToShowOpen,
        onOpen: onMediaToShowOpen,
        onClose: onMediaToShowClose
    } = useDisclosure();


    const {
        isOpen: isLocationOpen,
        onOpen: onLocationOpen,
        onClose: onLocationClose,
    } = useDisclosure();

    const toast = useToast();
    const cookies = useMemo(() => new Cookies(), []);

    useEffect(() => {
        const token = cookies.get('token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                if (decodedToken?.id) {
                    setOwnerId(decodedToken.id);
                }
            } catch (error) {
                console.error('Failed to decode token:', error);
            }
        }
    }, [cookies]);

    const resetForm = () => {
        setPropertyName('');
        setPropertyType('');
        setCapacity('');
        setRent('');
        setPropertyAddress('');
        setMediaFiles([]);
        setCurrAddress('');
        setCurrLocation();
        setPropertyLocation();
    }
    const {
        isOpen: isMediaOpen,
        onOpen: onMediaOpen,
        onClose: onMediaClose,
    } = useDisclosure();

    const handleMediaUploadComplete = (files) => {
        setMediaFiles(files); // Store selected files
        console.log(mediaFiles);
        onMediaClose();
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const data = {
            propertyName,
            ownerId: parseInt(ownerId, 10),
            propertyType,
            propertyAddress,
            capacity,
            rent,
            propertyLocation
        };

        try {
            const response = await createNewProperty(data);
            console.log(data);
            const createdPropId = response?.data?.newProperty?.id;
            console.log("Submitting data:", data);

            if (mediaFiles.length > 0) {
                const formData = new FormData();
                mediaFiles.forEach((media) => {
                    formData.append("mediaFiles", media.media);
                });
                await createMedia(createdPropId, formData);
                console.log(mediaFiles);
            }

            toast({
                title: "Property added.",
                description: "New property and media uploaded successfully.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });

            if (typeof onPropertyAdded === "function") {
                onPropertyAdded();
            }

            resetForm();
            setMediaFiles([]);
            onClose();
        } catch (error) {
            toast({
                title: "Failed to add property.",
                description: "Something went wrong.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        }
    };

    useEffect(() => {
        if (!isOpen) {
            resetForm();
        }
    }, [isOpen]);

    const handleLocationChange = useCallback((location) => {
        setCurrLocation({ latitude: location.latitude, longitude: location.longitude });
        setCurrAddress(location.address)
    }, []);

    const handleLocationSave = () => {
        onLocationClose();
        setPropertyLocation(currLocation); // Update state
    };

    const renderMediaThumbnail = (media) => {
        const isImage = media.mediaType === 'Image';
        const mediaFile = media.media;
    
        const handleThumbnailClick = () => handleMediaClick(media);
        const blobUrl = URL.createObjectURL(mediaFile); // No useEffect
    
        return (
            <Box position="relative" boxSize="100px" onClick={handleThumbnailClick}>
                {isImage ? (
                    <Image
                        src={blobUrl}
                        alt={`media-${mediaFile.name}`}
                        boxSize="100px"
                        objectFit="cover"
                        borderRadius="md"
                        cursor="pointer"
                        boxShadow="md"
                    />
                ) : (
                    <Box position="relative">
                        <Image
                            src={playIcon} // Or use blobUrl if mediaFile has image preview
                            boxSize="100px"
                            objectFit="cover"
                            borderRadius="md"
                            cursor="pointer"
                            boxShadow="md"
                        />
                        <Icon
                            as={FaPlayCircle}
                            color="whiteAlpha.900"
                            fontSize="2xl"
                            position="absolute"
                            top="50%"
                            left="50%"
                            transform="translate(-50%, -50%)"
                            pointerEvents="none"
                        />
                    </Box>
                )}
                <Icon
                    as={FaTimesCircle}
                    color="red.500"
                    position="absolute"
                    top={-3}
                    right={-3}
                    cursor="pointer"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteMedia(media);
                    }}
                />
            </Box>
        );
    };


    const handleMediaClick = (media) => {
        setSelectedMedia(media);
        if (media.mediaType === 'Image') {
            setImageModalOpen(true);
        } else if (media.mediaType === 'Video') {
            setVideoModalOpen(true);
        }
    };

    const handleDeleteMedia = (media) => {
        setMediaFiles((prevFiles) => prevFiles.filter((item) => item !== media));
    };
    



    return (
        <>
            <Drawer onClose={onClose} isOpen={isOpen} size='lg'>
                <DrawerOverlay />
                <DrawerContent>
                    <DrawerCloseButton color={'white'} size={'lg'} mt={'1'} />
                    <DrawerHeader
                        color={'white'}
                        bgColor={'black'}
                    >
                        <Heading fontSize={'3xl'}>Property Details</Heading>
                    </DrawerHeader>
                    <DrawerBody>
                        <FormControl isRequired>
                            <FormLabel fontWeight={'bold'}>Property Name</FormLabel>
                            <Input
                                placeholder='Enter Property Name'
                                type="text"
                                value={propertyName}
                                onChange={(e) => setPropertyName(e.target.value)}
                            />
                        </FormControl>
                        <FormControl isRequired>
                            <FormLabel fontWeight={'bold'}>Property Type</FormLabel>
                            <RadioGroup value={propertyType} onChange={setPropertyType}>
                                <HStack spacing="24px">
                                    <Radio value="Hostel">Hostel</Radio>
                                    <Radio value="PG">PG</Radio>
                                    <Radio value="Flat">Flat</Radio>
                                </HStack>
                            </RadioGroup>
                        </FormControl>
                        {propertyType && (
                            <FormControl isRequired mt={4}>
                                <FormLabel>
                                    {propertyType === "Flat" ? "BHK Type" : "Sharing Type"}
                                </FormLabel>
                                <RadioGroup value={capacity} onChange={setCapacity}>
                                    <HStack spacing="24px">
                                        {propertyType === "Flat" ? (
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
                        )}



                        <SimpleGrid columns='2' spacing="5">
                            <FormControl isRequired size={'10'}>
                                <FormLabel fontWeight={'bold'}>Rent</FormLabel>
                                <InputGroup>
                                    <Input
                                        type='number'
                                        placeholder='Rent'
                                        value={rent}
                                        onChange={(e) => setRent(e.target.value)}
                                    />
                                    <InputRightAddon>/Month</InputRightAddon>
                                </InputGroup>

                            </FormControl>
                        </SimpleGrid>

                        <FormControl isRequired>
                            <FormLabel fontWeight={'bold'}>Add Location</FormLabel>
                            <HStack spacing={3} mb={4}>
                                <Button
                                    leftIcon={<FaLocationDot size={22} />}
                                    colorScheme='black'
                                    variant='outline'
                                    onClick={onLocationOpen}
                                    _hover={{
                                        bg: 'black',
                                        color: 'white',
                                    }}
                                >
                                    Add Location
                                </Button>
                                {propertyLocation && (
                                    <TiTick color="green" size={28} />
                                )}
                                {currAddress && (
                                    <>
                                        <Text>{currAddress}</Text>
                                    </>

                                )}

                            </HStack>



                            <FormControl isRequired>
                                <FormLabel fontWeight={'bold'}>Address</FormLabel>
                                <Input
                                    placeholder='Enter your full address'
                                    type="text"
                                    value={propertyAddress}
                                    onChange={(e) => setPropertyAddress(e.target.value)}
                                />
                            </FormControl>



                            <Modal isOpen={isLocationOpen} onClose={onLocationClose} size={'4xl'}>
                                <ModalOverlay />
                                <ModalContent>
                                    <ModalHeader>Add Location</ModalHeader>
                                    <ModalCloseButton />
                                    <ModalBody>
                                        <AddLocationModal
                                            onLocationChange={handleLocationChange}
                                        />
                                    </ModalBody>
                                    <ModalFooter>
                                        <Stack direction='row' spacing={4} align='center'>
                                            <Button color='white' bgColor={'black'} variant='solid' onClick={handleLocationSave}>
                                                Save Location
                                            </Button>
                                            <Button colorScheme='red' variant='solid' onClick={onLocationClose}>
                                                Cancel
                                            </Button>
                                        </Stack>
                                    </ModalFooter>
                                </ModalContent>
                            </Modal>
                        </FormControl>


                        <FormControl mt={4}>
                            <FormLabel fontWeight={'bold'}>Add Media</FormLabel>
                            <Button
                                leftIcon={<AiFillFileAdd />}
                                onClick={onMediaOpen}
                                variant="outline"
                            >
                                Add Media
                            </Button>
                            <AddMediaModal
                                isOpen={isMediaOpen}
                                onClose={onMediaClose}
                                onUploadComplete={handleMediaUploadComplete}
                            />
                        </FormControl>
                        <br />
                        {mediaFiles.length > 0 ? (
                            <SimpleGrid columns={6} spacing={20}>
                                {mediaFiles.slice(0, 5).map((media) => (
                                    <Box key={media.id} onClick={() => handleMediaClick(media)}>
                                        {renderMediaThumbnail(media)}
                                    </Box>
                                ))}
                                {mediaFiles.length > 5 && (
                                    <Button
                                        onClick={() => {
                                            setMediaToShow(mediaFiles);
                                            onMediaToShowOpen();
                                        }}
                                        boxSize="100px"
                                        fontSize="md"
                                        variant="outline"
                                        colorScheme="blue"
                                    >
                                        +{mediaFiles.length - 5}
                                    </Button>
                                )}
                            </SimpleGrid>
                        ) : (
                            <Text fontSize="md">No media found.</Text>
                        )}


                        {isImageModalOpen && selectedMedia && selectedMedia.mediaType === 'Image' && (
                            <ViewImageModal
                                isOpen={isImageModalOpen}
                                onClose={() => setImageModalOpen(false)}
                                imageSrc={URL.createObjectURL(selectedMedia.media)}
                                heading={'View Image'}
                            />
                        )}
                        {isVideoModalOpen && selectedMedia && selectedMedia.mediaType === 'Video' && (
                            <ViewVideoModal
                                isOpen={isVideoModalOpen}
                                onClose={() => setVideoModalOpen(false)}
                                videoSrc={URL.createObjectURL(selectedMedia.media)}
                                heading={'View Video'}
                            />
                        )}

                        <Modal isOpen={isMediaToShowOpen} onClose={onMediaToShowClose} size="xl" isCentered>
                            <ModalOverlay />
                            <ModalContent>
                                <ModalHeader>All Media Files</ModalHeader>
                                <ModalCloseButton />
                                <ModalBody>
                                    <SimpleGrid columns={[2, 3]} spacing={4}>
                                        {mediaToShow.map((media) => (
                                            <Box key={media.id} position="relative" onClick={() => handleMediaClick(media)}>
                                                {renderMediaThumbnail(media)}
                                            </Box>
                                        ))}
                                    </SimpleGrid>
                                </ModalBody>
                                <ModalFooter>
                                    <Button colorScheme="blue" onClick={onClose}>Close</Button>
                                </ModalFooter>
                            </ModalContent>
                        </Modal>

                    </DrawerBody>
                    <DrawerFooter>
                        <Stack direction='row' spacing={4} align='center'>
                            <Button color='white' bgColor={'black'} variant='solid' onClick={handleSubmit}>
                                Save
                            </Button>
                            <Button colorScheme='red' variant='solid' onClick={onClose}>
                                Cancel
                            </Button>
                        </Stack>
                    </DrawerFooter>
                </DrawerContent>

            </Drawer>
        </>
    )
}

export default AddPropertyDrawer