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
    useDisclosure
} from '@chakra-ui/react';
import { getCommunicationsByOwnerId } from '../Services/CommunicationService';
  import { getUser } from '../Services/UserService';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import StudentContactInfoModal from './StudentContactInfoModal';

const OwnerCommunications = () => {
    const [ownerId, setOwnerId] = useState();
    const [communications, setCommunications] = useState([]);
    const [selectedUser, setSelectedUser] = useState();
    const [userNames, setUserNames] = useState({});

    const cookies = useMemo(() => new Cookies(), []);

    const {
        isOpen: isDetailsOpen,
        onOpen: onDetailsOpen,
        onClose: onDetailsClose
    } = useDisclosure();


    const handleViewProperty = async (userId) => {
        const response = await getUser(userId);
        setSelectedUser(response.data);
        onDetailsOpen();
    }

    // Fetch usernames for all unique userIds
    useEffect(() => {
        const fetchUserNames = async () => {
            const userIds = [...new Set(communications.map(c => c.userId))];
            const names = {};
            for (let id of userIds) {
                try {
                    const response = await getUser(id);
                    const user = response.data;
                    names[id] = `${user.firstName} ${user.lastName}`;
                } catch (error) {
                    names[id] = 'Unknown User';
                    console.error('Error fetching user:', error);
                }
            }
            setUserNames(names);
        };

        if (communications.length > 0) {
            fetchUserNames();
        }
    }, [communications]);


    useEffect(() => {
        const token = cookies.get('token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                const userId = decodedToken?.id;
                setOwnerId(parseInt(userId));
            } catch (error) {
                console.error('Failed to decode token:', error);
            }
        }
    }, [cookies]);

    useEffect(() => {
        if (ownerId) {
            const fetchCommunications = async () => {
                try {
                    const response = await getCommunicationsByOwnerId(ownerId);
                    setCommunications(
                        response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    );

                    console.log("Fetched communications:", response.data);

                } catch (error) {
                    console.error('Failed to fetch entries:', error);
                }
            };
            fetchCommunications();
        }

    }, [ownerId])

    return (
        <>
            <Heading as='h2' size='xl' pl={3} color='#271b25' mb={5}>
                Communications
            </Heading>


            <TableContainer>
                <Table variant="striped" colorScheme="blue">
                    <Thead bg="blue.50">
                        <Tr>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3}>
                                Property
                            </Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w="20%">
                                Name
                            </Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w="20%">
                                Date - Time
                            </Th>
                        </Tr>
                    </Thead>

                    <Tbody>
                        {communications.length === 0 ? (
                            <Tr>
                                <Td colSpan={3}>No communications found.</Td>
                            </Tr>
                        ) : (
                            communications.map((communication) => (
                                <Tr
                                    key={communication.id}
                                    cursor={'pointer'}
                                    onClick={() => { handleViewProperty(communication.userId) }}
                                >
                                    <Td>{communication.propertyName || 'Property Name'}</Td>
                                    <Td>{userNames[communication.userId] || 'Loading...'}</Td>
                                    <Td>
                                        {new Date(communication.createdAt).toLocaleString('en-GB', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                            hour12: true,
                                        })}
                                    </Td>
                                </Tr>
                            ))
                        )}

                    </Tbody>

                </Table>
            </TableContainer >

            <StudentContactInfoModal
                isOpen={isDetailsOpen}
                onClose={onDetailsClose}
                user={selectedUser}
            />
        </>
    );
};

export default OwnerCommunications;
