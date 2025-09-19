import React, { useState, useEffect, useMemo } from 'react';
import {
    Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter,
    ModalBody, ModalCloseButton, Button, FormControl, FormLabel, Text, HStack, Icon, useToast
} from '@chakra-ui/react';
import { MdEmail } from 'react-icons/md';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { IoIosSend } from "react-icons/io";
import { getUser } from '../Services/UserService';
import { sendEmail } from '../Services/MailService';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import { createNewEntry } from '../Services/CommunicationService';

const OwnerContactInfoModal = ({ isOpen, onClose, property }) => {
    const [owner, setOwner] = useState();
    const [user, setUser] = useState();
    const cookies = useMemo(() => new Cookies(), []);
    const toast = useToast();


    useEffect(() => {
        const fetchOwnerAndUser = async () => {
            try {
                // Fetch owner details if ownerId exists
                if (property.ownerId) {
                    const ownerResponse = await getUser(property.ownerId);
                    setOwner(ownerResponse.data);
                }

                // Fetch user details if token exists
                const token = cookies.get('token');
                if (token) {
                    const decodedToken = jwtDecode(token);
                    const userId = decodedToken?.id;
                    if (userId) {
                        const userResponse = await getUser(userId);
                        setUser(userResponse.data);
                    }
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchOwnerAndUser();
    }, [cookies, property.ownerId]);


    const handleMail = () => {
        if (owner?.emailId) {
            const email = owner.emailId;
            const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
            window.open(gmailURL, '_blank'); // opens in a new tab
        }
    };

    const handleWhatsApp = () => {
        const phoneNumber = owner?.phoneNumber; // make sure it's in international format, e.g., '919876543210'
        const message = "Hi, I'm interested in your property.";

        if (phoneNumber) {
            const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank'); // opens WhatsApp Web in a new tab
        }
    };

    const html = `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; padding: 20px;">
    <!-- Header -->
    <div style="background-color: #ff7d29; color: white; padding: 15px 20px; text-align: center; border-radius: 5px 5px 0 0;">
      <h2 style="margin: 0;">🏠 Property Request Received</h2>
    </div>

    <!-- Body -->
    <div style="padding: 20px;">
      <p>Hello <strong>${owner?.firstName} ${owner?.lastName}</strong>,</p>
      <p>You have received a new request for your property <strong>"${property.propertyName}"</strong>.</p>

      <h3 style="margin-top: 30px; color: #ff7d29;">👤 User Details:</h3>
      <ul style="line-height: 1.6;">
        <li><strong>Name:</strong> ${user?.firstName} ${user?.lastName} </li>
        <li><strong>Email:</strong> ${user?.emailId}</li>
        <li><strong>Phone:</strong> ${user?.phoneNumber}</li>
      </ul>

      <h3 style="margin-top: 30px; color: #ff7d29;">🏡 Property Summary:</h3>
      <ul style="line-height: 1.6;">
        <li><strong>Property Name:</strong> ${property.propertyName}</li>
        <li><strong>Location:</strong> ${property.propertyAddress}</li>
        <li><strong>Rent:</strong> ₹${property.rent}</li>
        <li><strong>Type:</strong> ${property.propertyType} (${property.capacity})</li>
      </ul>

      <p style="margin-top: 30px;">Please get in touch with the user at your earliest convenience.</p>
    </div>

    <!-- Footer -->
    <div style="background-color: #f0f0f0; padding: 15px 20px; text-align: center; color: #777; border-radius: 0 0 5px 5px;">
      <p style="margin: 0;">This is an automated message from <strong>Campus Nest</strong> — your property management solution.</p>
    </div>
  </div>
`;

    const subject = `💼 You've Received a Property Inquiry – View Now 📝`;

    const text = `📬 A Potential Tenant Has Reached Out Regarding Your Property Listing – Review Their Details and Connect Today 🏡 Your property has caught someone’s eye – take the next step in securing a tenant.`

    const handleSendRequest = async () => {
        const emailContent = {
            email: owner.emailId,
            subject,
            text,
            html
        };

        const newEntry = {
            userId: user.id,
            propertyId: property.id
        };

        try {
            const response = await createNewEntry(newEntry);
            if (response.status === 208) {
                toast({
                    title: "Request already sent",
                    status: "warning",
                    duration: 3000,
                    isClosable: true,
                });
                return;

            }
            await sendEmail(emailContent);

            toast({
                title: "Request sent successfully.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });

        } catch (error) {
            console.error("Error sending request ", error);
            toast({
                title: "Error sending request.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } finally {
            onClose();
        }
    }






    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay />
            <ModalContent borderRadius="2xl" px={4}>
                <ModalHeader fontWeight="bold">Owner's Contact Information</ModalHeader>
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
                            {owner?.emailId || 'N/A'}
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
                            {owner?.phoneNumber || 'N/A'}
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
                    <Button
                        leftIcon={<IoIosSend />}
                        colorScheme='black'
                        variant='outline'
                        _hover={{ bg: 'black', color: 'white' }}
                        mr={3}
                        onClick={handleSendRequest}
                    >
                        Send Request
                    </Button>
                    <Button colorScheme='red' variant='solid' onClick={onClose}>
                        Close
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default OwnerContactInfoModal;
