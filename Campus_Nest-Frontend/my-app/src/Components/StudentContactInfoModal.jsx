import React from 'react';
import {
    Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter,
    ModalBody, ModalCloseButton, Button, FormControl, FormLabel, Text, HStack, Icon
} from '@chakra-ui/react';
import { MdEmail } from 'react-icons/md';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const StudentContactInfoModal = ({ isOpen, onClose, user }) => {
    const handleMail = () => {
        if (user?.emailId) {
            const email = user.emailId;
            const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
            window.open(gmailURL, '_blank'); // opens in a new tab
        }
    };

    const handleWhatsApp = () => {
        const phoneNumber = user?.phoneNumber;
        const message = "Hi, I'm interested in your property.";

        if (phoneNumber) {
            const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay />
            <ModalContent borderRadius="2xl" px={4}>
                <ModalHeader fontWeight="bold">User's Contact Information</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <FormControl mb={4}>
                        <FormLabel>
                            <HStack>
                                <Icon as={MdEmail} color="gray.600" />
                                <Text>Email Address</Text>
                            </HStack>
                        </FormLabel>
                        <Text color="blue.500" cursor="pointer" _hover={{ color: "black" }} onClick={handleMail}>
                            {user?.emailId || 'N/A'}
                        </Text>
                    </FormControl>

                    <FormControl mb={4}>
                        <FormLabel>
                            <HStack>
                                <Icon as={FaPhoneAlt} color="gray.600" />
                                <Text>Mobile Number</Text>
                            </HStack>
                        </FormLabel>
                        <Text color="blue.500" cursor="pointer" _hover={{ color: "black" }}>
                            {user?.phoneNumber || 'N/A'}
                        </Text>
                    </FormControl>

                    <FormControl>
                        <FormLabel>
                            <HStack>
                                <Icon as={FaWhatsapp} color="gray.600" />
                                <Text>WhatsApp</Text>
                            </HStack>
                        </FormLabel>
                        <Text color="blue.500" cursor="pointer" _hover={{ color: "black" }} onClick={handleWhatsApp}>
                            Say Hi !!
                        </Text>
                    </FormControl>
                </ModalBody>

                <ModalFooter>
                    <Button colorScheme='red' variant='solid' onClick={onClose}>
                        Close
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default StudentContactInfoModal;
