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
import { getCommunicationsByUserId } from '../Services/CommunicationService';
import { getPropertyById } from '../Services/PropertyService';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import ViewPropertyDrawer from './ViewPropertyDrawer';

const StudentCommunications = () => {
    const [userId, setUserId] = useState();
    const [communications, setCommunications] = useState([]);
    const [selectedProperty, setSelectedProperty] = useState();
    const cookies = useMemo(() => new Cookies(), []);

    const {
        isOpen: isDetailsOpen,
        onOpen: onDetailsOpen,
        onClose: onDetailsClose
    } = useDisclosure();


    const handleViewProperty = async (propId) => {
        const response = await getPropertyById(propId);
        setSelectedProperty(response.data);
        onDetailsOpen();
    }



    useEffect(() => {
        const token = cookies.get('token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                const userId = decodedToken?.id;
                setUserId(parseInt(userId));
            } catch (error) {
                console.error('Failed to decode token:', error);
            }
        }
    }, [cookies]);

    useEffect(() => {
        if (userId) {
            const fetchCommunications = async () => {
                try {
                    const response = await getCommunicationsByUserId(userId);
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

    }, [userId])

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
                                Date - Time
                            </Th>
                        </Tr>
                    </Thead>

                    <Tbody>
                        {communications.length === 0 ? (
                            <Tr>
                                <Td colSpan={2}>No communications found.</Td>
                            </Tr>
                        ) : (
                            communications.map((communication) => (
                                <Tr
                                    key={communication.id}
                                    cursor={'pointer'}
                                    onClick={() => { handleViewProperty(communication.propertyId) }}
                                >
                                    <Td>{communication.propertyName || 'Property Name'}</Td>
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
            </TableContainer>


            <ViewPropertyDrawer
                isOpen={isDetailsOpen}
                onClose={onDetailsClose}
                property={selectedProperty}
                allowEdit={false}
                onlyView={true}
            />


        </>
    );
};

export default StudentCommunications;
