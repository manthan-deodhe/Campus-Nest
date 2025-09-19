import React, { useRef, useState } from 'react';
import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    Button,
    Stack,
    Box,
    Image,
    Text,
    IconButton,
} from '@chakra-ui/react';
import { FaTrash } from 'react-icons/fa';

const AddMediaModal = ({ isOpen, onClose, onUploadComplete }) => {
    const [mediaFiles, setMediaFiles] = useState([]);
    const [showPreview, setShowPreview] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const files = Array.from(event.target.files);
        const formattedFiles = files.map(file => ({
            media: file,
            mediaType: file.type.startsWith('image/') ? 'Image' : file.type.startsWith('video/') ? 'Video' : 'Other'
        }));
        setMediaFiles(formattedFiles);
        setShowPreview(true);
    };

    const confirmSelection = () => {
        if (mediaFiles.length === 0) {
            alert('No files selected');
            return;
        }
        onUploadComplete(mediaFiles);
    };

    const handleClose = () => {
        setMediaFiles([]);
        setShowPreview(false);
        onClose();
    };

    const handleDeleteFile = (index) => {
        setMediaFiles((prev) => prev.filter((_, i) => i !== index));
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} size="lg" isCentered>
            <ModalOverlay />
            <ModalContent>
                <ModalHeader>Add Media Files</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <Button onClick={() => fileInputRef.current.click()} colorScheme="blue" mb={4}>
                        Choose Files
                    </Button>
                    <input
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        onChange={handleFileChange}
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                    />
                    {showPreview && (
                        <Stack mt={4}>
                            {mediaFiles.map((file, index) => (
                                <Box key={index} border="1px" p={2}>
                                    <Text>{file.media.name}</Text>
                                    {file.mediaType === 'Image' && (
                                        <Image
                                            src={URL.createObjectURL(file.media)}
                                            alt={`preview-${file.media.name}`}
                                            boxSize="100px"
                                            objectFit="cover"
                                        />
                                    )}
                                    {file.mediaType === 'Video' && (
                                        <video
                                            src={URL.createObjectURL(file.media)}
                                            controls
                                            style={{ width: '100%' }}
                                        />
                                    )}
                                    <IconButton
                                        icon={<FaTrash />}
                                        onClick={() => handleDeleteFile(index)}
                                        colorScheme="red"
                                        size="sm"
                                        mt={2}
                                        aria-label="Delete"
                                    />
                                </Box>
                            ))}
                        </Stack>
                    )}
                </ModalBody>
                <ModalFooter>
                    <Button colorScheme="blue" onClick={confirmSelection}>
                        Confirm Selection
                    </Button>
                    <Button variant="ghost" onClick={handleClose}>
                        Cancel
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default AddMediaModal;
