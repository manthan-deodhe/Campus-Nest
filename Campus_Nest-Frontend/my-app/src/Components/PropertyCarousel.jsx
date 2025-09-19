import React, { useEffect, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { getMediaForProperty } from '../Services/MediaService';
import { Box, Image, Spinner, Center, Icon } from '@chakra-ui/react';
import { FaPlayCircle } from 'react-icons/fa';
import playIcon from '../Assets/sample-image.png';
import noMedia from '../Assets/NoMedia.png'


const PropertyCarousel = ({ propertyId }) => {
    const [mediaFiles, setMediaFiles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMedia = async () => {
            try {
                const res = await getMediaForProperty(propertyId);
                if (res && res.data && Array.isArray(res.data.media)) {
                    setMediaFiles(res.data.media);
                } else {
                    setMediaFiles([]);
                }
            } catch (error) {
                console.error('Error fetching media:', error);
                setMediaFiles([]);
            } finally {
                setLoading(false);
            }
        };

        if (propertyId) {
            fetchMedia();
        }
    }, [propertyId]);

    if (loading) {
        return (
            <Center h="200px">
                <Spinner size="lg" />
            </Center>
        );
    }

    if (mediaFiles.length === 0) {
        return (
            <Box h="200px" bg="gray.200" display="flex" justifyContent="center" alignItems="center">
                <Image
                    src={noMedia} // Thumbnail or image preview for the video
                    boxSize="90%"
                    objectFit="cover"
                    borderRadius="md"
                    cursor="pointer"
                    boxShadow="md"
                />
            </Box>
        );
    }

    return (
        <Carousel
            showThumbs={false}
            autoPlay
            infiniteLoop
            interval={3000}
            showStatus={false}
            dynamicHeight={false}
        >
            {mediaFiles.map((media, index) => {
                const isImage = media.mediaType === 'Image';
                const blobUrl = media.mediaLink; // Use actual URL or blob URL here

                return (
                    <Box key={index} height="200px" borderRadius="lg" overflow="hidden">
                        {isImage ? (
                            <Image
                                src={blobUrl}
                                alt={`Property ${index + 1}`}
                                objectFit="cover"
                                width="100%"
                                height="200px"
                            />
                        ) : (
                            <Box position="relative">
                                <Image
                                    src={playIcon} // Thumbnail or image preview for the video
                                    boxSize="100%"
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
                    </Box>
                );
            })}
        </Carousel>
    );
};

export default PropertyCarousel;
