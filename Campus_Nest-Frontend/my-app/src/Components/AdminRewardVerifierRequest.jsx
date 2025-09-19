import React, { useState, useEffect, useMemo } from 'react';
import {
    Heading,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    TableContainer,
    IconButton,
    useDisclosure,
    SimpleGrid,
    Tooltip
} from '@chakra-ui/react';
import { getAllRatings, incentivizeTheVerifier } from '../Services/RatingService';
import { getPropertyById } from '../Services/PropertyService';
import { sendEmail } from '../Services/MailService';
import { getUser } from '../Services/UserService';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import Rating from './Rating';
import { FaDollarSign, FaStar } from 'react-icons/fa';
import RatingsModal from './RatingsModal';


const PropertyCell = ({ propertyId }) => {
    const [propertyName, setPropertyName] = useState('Property Name');

    useEffect(() => {
        const fetchAddress = async () => {
            try {
                const response = await getPropertyById(parseInt(propertyId));
                const property = response.data;
                const name = `${property.capacity} ${property.propertyType} at ${property.propertyName}, ${property.propertyAddress}`;
                setPropertyName(name);
            } catch (error) {
                console.error(`Error getting propertyAddress for property id: ${propertyId}`);
            }
        };

        if (propertyId) fetchAddress();
    }, [propertyId]);

    return <Td style={{ wordBreak: 'break-word', whiteSpace: 'normal' }}>
        {propertyName}
    </Td>
};

const UserNameCell = ({ userId }) => {
    const [userName, setUserName] = useState('User Name');

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await getUser(userId);
                const user = response.data;
                const name = `${user.firstName} ${user.lastName}`;
                setUserName(name);
            } catch (error) {
                console.error(`Error getting userName for user id: ${userId}`);
            }
        };

        if (userId) fetchUser();
    }, [userId]);

    return <Td style={{ wordBreak: 'break-word', whiteSpace: 'normal' }}>
        {userName}
    </Td>

};

const AdminRewardVerifierRequest = () => {
    const [userId, setUserId] = useState();
    const [history, setHistory] = useState([]);
    const cookies = useMemo(() => new Cookies(), []);
    const [selectedProperty, setSelectedProperty] = useState();

    const {
        isOpen: isRatingsOpen,
        onOpen: onRatingsOpen,
        onClose: onRatingsClose,
    } = useDisclosure();

    useEffect(() => {
        const token = cookies.get('token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                const userId = decodedToken?.id;
                setUserId(parseInt(userId));

            } catch (error) {
                console.error('Failed to decode token or fetch user:', error);
            }
        };

    }, [cookies]);

    const getEmailIdOfTheUser = async (userId) => {
        const response = await getUser(userId);
        const emailId = response.data.emailId;
        return emailId;
    }


    const handleSelectProperty = async (propertyId) => {
        const response = await getPropertyById(propertyId);
        setSelectedProperty(response.data);
        onRatingsOpen();
    }

    const handleSendIncentive = async ({ propertyId, verifierId }) => {
        const email = await getEmailIdOfTheUser(verifierId); // Await the async function
        console.log(email);
    
        const html = `
          <div style="font-family: Arial, sans-serif; background-color: #fdf6e3; padding: 20px; border-radius: 10px; color: #333;">
            <h2 style="color: #27ae60;">✅ Property Verified Successfully!</h2>
            <p>Hey there 👋,</p>
            <p>Thanks a ton for helping us verify the property 🏡.</p>
            <p>
              As a token of our appreciation, you've earned <strong>₹50</strong>! 💰
            </p>
            <p>
              To receive the payment, simply <strong>reply to this email</strong> with your <strong>UPI ID</strong> and we'll transfer the amount right away 🚀.
            </p>
            <p style="margin-top: 30px;">Cheers,<br><strong>The Verification Team 🛡️</strong></p>
          </div>
        `;
    
        const subject = "🎉 You've Earned ₹50! Just One Step Left... 💸";
    
        const emailContent = {
            email,
            subject,
            html
        };
    
        await incentivizeTheVerifier(propertyId);
        await sendEmail(emailContent);
        fetchHistory();
    };
    

    const fetchHistory = async () => {
        try {
            const response = await getAllRatings();
            setHistory(
                response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            );

            console.log("Fetched indexs:", response.data);

        } catch (error) {
            console.error('Failed to fetch entries:', error);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchHistory();
        }

    }, [userId])


    return (
        <>
            <Heading as='h2' size='xl' pl={3} color='#271b25' mb={5}>
                Reward Verifier
            </Heading>


            <TableContainer>
                <Table variant="striped" colorScheme="blue">
                    <Thead bg="blue.50">
                        <Tr>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w={'50%'}>
                                Property
                            </Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w={'15%'}>
                                User Name
                            </Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w={'10%'}>
                                Rating
                            </Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w="20%">
                                Date - Time
                            </Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w="20%">
                                Actions
                            </Th>
                        </Tr>
                    </Thead>

                    <Tbody >
                        {history.length === 0 ? (
                            <Tr>
                                <Td colSpan={3}>No history found.</Td>
                            </Tr>
                        ) : (
                            history.map((index) => (
                                <Tr
                                    key={index.id}
                                >
                                    <PropertyCell propertyId={index.propertyId} />
                                    <UserNameCell userId={index.verifierId} />
                                    <Td>
                                        <Rating
                                            value={index.rateOutOfFive}
                                        />
                                    </Td>
                                    <Td>
                                        {new Date(index.createdAt).toLocaleString('en-GB', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                            hour12: true,
                                        })}
                                    </Td>
                                    <Td>
                                        <SimpleGrid columns={2} spacing={5}>
                                            <Tooltip label="View Ratings" hasArrow placement="auto">
                                                <IconButton
                                                    icon={<FaStar size={20} />}
                                                    variant="ghost"
                                                    aria-label="Block"
                                                    _hover={{
                                                        bg: "black",
                                                        color: "#FFFFFF",
                                                    }}
                                                    color="black"
                                                    borderRadius="full"
                                                    onClick={() => handleSelectProperty(index.propertyId)}
                                                    size="md"
                                                />
                                            </Tooltip>

                                            <Tooltip
                                                label={index.incentiveGiven ? "Incentives already given" : "Sent The Request for Incentives"}
                                                hasArrow placement="auto">
                                                <IconButton
                                                    icon={<FaDollarSign size={20} />}
                                                    variant="ghost"
                                                    aria-label="Block"
                                                    _hover={{
                                                        bg: "black",
                                                        color: "#FFFFFF",
                                                    }}
                                                    color="black"
                                                    borderRadius="full"
                                                    size="md"
                                                    onClick={() => { handleSendIncentive({ propertyId: index.propertyId, verifierId: index.verifierId }) }}
                                                    isDisabled={index.incentiveGiven}
                                                />
                                            </Tooltip>
                                        </SimpleGrid>
                                    </Td>
                                </Tr>
                            ))
                        )}

                    </Tbody>

                </Table>
            </TableContainer>

            <RatingsModal
                isOpen={isRatingsOpen}
                onClose={onRatingsClose}
                isVerifier={true}
                isPropertyVerified={true}
                property={selectedProperty}
            />



        </>
    );
};

export default AdminRewardVerifierRequest;
