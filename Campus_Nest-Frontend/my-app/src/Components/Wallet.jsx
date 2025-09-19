import React, { useState, useEffect } from 'react';
import { Flex, Text, Icon } from '@chakra-ui/react';
import { LuCoins } from "react-icons/lu";
import { getAllTheIncentivizedRatingsByPropertyId } from '../Services/RatingService';

const Wallet = ({ userId }) => {
    const [incentives, setIncentives] = useState([]);

    useEffect(() => {
        const fetchIncentives = async () => {
            try {
                const response = await getAllTheIncentivizedRatingsByPropertyId(parseInt(userId));
                setIncentives(response.data || []); // Default to empty array if null
            } catch (error) {
                console.error(`Error getting incentives for userId: ${userId}`, error);
                setIncentives([]); // Fallback to prevent null state
            }
        };

        if (userId) fetchIncentives();
    }, [userId]);

    return (
        <Flex
            align="center"
            borderRadius="full"
            borderWidth="1px"
            borderColor="black"
            px={4}
            py={2}
            fontWeight="bold"
            w="fit-content"
            gap={2}
        >
            <Text>
                Wallet : {incentives.length}
            </Text>
            <Icon as={LuCoins} color="yellow.400" boxSize={5} />
        </Flex>
    );
};

export default Wallet;
