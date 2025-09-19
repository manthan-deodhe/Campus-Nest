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
} from '@chakra-ui/react';
import { getAllTheHistoryOfTheVerifier } from '../Services/RatingService';
import { getPropertyById } from '../Services/PropertyService';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';


const PropertyCell = ({ propertyId }) => {
    const [propertyName, setPropertyName] = useState('Property Name');

    useEffect(() => {
        const fetchAddress = async () => {
            try {
                const response = await getPropertyById(propertyId);
                const property = response.data;
                const name = `${property.capacity} ${property.propertyType} at ${property.propertyName}, ${property.propertyAddress}`;
                setPropertyName(name);
            } catch (error) {
                console.error(`Error getting propertyAddress for property id: ${propertyId}`);
            }
        };

        if (propertyId) fetchAddress();
    }, [propertyId]);

    return <Td>{propertyName}</Td>;
};

const VerifierHistory = () => {
    const [userId, setUserId] = useState();
    const [history, setHistory] = useState([]);
    const cookies = useMemo(() => new Cookies(), []);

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
            const fetchHistory = async () => {
                try {
                    const response = await getAllTheHistoryOfTheVerifier(userId);
                    setHistory(
                        response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    );

                    console.log("Fetched indexs:", response.data);

                } catch (error) {
                    console.error('Failed to fetch entries:', error);
                }
            };
            fetchHistory();
        }

    }, [userId])


    return (
        <>
            <Heading as='h2' size='xl' pl={3} color='#271b25' mb={5}>
                Verifier History
            </Heading>


            <TableContainer>
                <Table variant="striped" colorScheme="blue">
                    <Thead bg="blue.50">
                        <Tr>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3}>
                                Property
                            </Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3}>
                                Task
                            </Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w="20%">
                                Date - Time
                            </Th>
                        </Tr>
                    </Thead>

                    <Tbody>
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
                                    <Td>{'Verification of property'}</Td>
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
                                </Tr>
                            ))
                        )}

                    </Tbody>

                </Table>
            </TableContainer>



        </>
    );
};

export default VerifierHistory;
