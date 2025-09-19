import React, { useState } from 'react';
import {
    Box,
    Input,
    List,
    ListItem,
    Spinner,
} from '@chakra-ui/react';

const LocationSearchbar = ({ handleClick }) => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchSuggestions = async (input) => {
        setLoading(true);
        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(input)}`
            );
            const data = await res.json();
            setSuggestions(data);
        } catch (error) {
            console.error('Error fetching suggestions:', error);
            setSuggestions([]);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const input = e.target.value;
        setQuery(input);

        if (input.length > 3) {
            fetchSuggestions(input);
        } else {
            setSuggestions([]);
        }
    };

    const handleSelect = (place) => {
        if (place && place.lat && place.lon && place.display_name) {

            console.log('Latitude:', place.lat);
            console.log('Longitude:', place.lon);

            const propertyLocation = {
                latitude: parseFloat(place.lat),
                longitude: parseFloat(place.lon)
            };

            handleClick(propertyLocation);
            setQuery(place.display_name);
            setSuggestions([]);
        }

    };

    return (
        <Box width="100%" maxW="800px" mt={0} mx="auto" position="relative">
            <Box display="flex" gap={2}>
                <Input
                    placeholder="Search address . . . . "
                    value={query}
                    onChange={handleChange}
                    size="lg"
                    height="50px"
                />
            </Box>

            {loading && <Spinner mt={2} />}

            {suggestions.length > 0 && (
                <List
                    bg="white"
                    mt={2}
                    border="1px solid #ccc"
                    borderRadius="md"
                    zIndex={10}
                    position="absolute"
                    width="100%"
                    maxH="300px"
                    overflowY="auto"
                    boxShadow="md"
                >
                    {suggestions.map((place) => (
                        <ListItem
                            key={place.place_id}
                            px={3}
                            py={2}
                            _hover={{ bg: 'gray.100', cursor: 'pointer' }}
                            onClick={() => handleSelect(place)}
                        >
                            {place.display_name}
                        </ListItem>
                    ))}
                </List>
            )}
        </Box>
    );
};

export default LocationSearchbar;
