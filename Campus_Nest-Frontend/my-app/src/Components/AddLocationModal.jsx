import React, { useEffect, useRef, useState } from 'react';
import {
  Box, Button, Input, Text, VStack, Spinner
} from '@chakra-ui/react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const AddLocationModal = ({ onLocationChange }) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [lat, setLat] = useState(null);
  const [lng, setLng] = useState(null);
  const [address, setAddress] = useState('');
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const debounceRef = useRef(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!map && mapRef.current && mapRef.current._leaflet_id == null) {
      const leafletMap = L.map(mapRef.current).setView([19.076, 72.8777], 15); // Mumbai

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(leafletMap);

      leafletMap.on('moveend', () => {
        const center = leafletMap.getCenter();
        setLat(center.lat.toFixed(6));
        setLng(center.lng.toFixed(6));
        fetchAddress(center.lat, center.lng);
      });

      setMap(leafletMap);
      fetchAddress(19.076, 72.8777);
      setLat(19.076);
      setLng(72.8777);
    }
  }, [map]);

  useEffect(() => {
    if (lat !== null && lng !== null) {
      onLocationChange({ latitude: parseFloat(lat), longitude: parseFloat(lng), address: address });
    }
  }, [lat, lng, address, onLocationChange]);



  const fetchAddress = async (lat, lng) => {
    try {
      setLoading(true);
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
      const data = await res.json();
      setAddress(data.display_name || '');
    } catch (err) {
      setAddress('Address not found');
    } finally {
      setLoading(false);
    }
  };

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          map.setView([latitude, longitude], 16);
        },
        (err) => {
          if (err.code === 1) {
            alert("Permission denied. Please allow location access in your browser settings.");
          } else if (err.code === 2) {
            alert("Position unavailable. Try again later.");
          } else if (err.code === 3) {
            alert("Timeout. Unable to fetch your location.");
          } else {
            alert("Error fetching location.");
          }
          console.error("Geolocation error:", err);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };



  const handleSearchChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(debounceRef.current);

    if (val.length > 2) {
      debounceRef.current = setTimeout(async () => {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(val)}&addressdetails=1`);
        const data = await res.json();
        setSuggestions(data);
      }, 300);
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (loc) => {
    map.setView([loc.lat, loc.lon], 16);
    setQuery(loc.display_name);
    setSuggestions([]);
  };

  return (
    <VStack spacing={4} align="stretch">
      <Box position="relative">
        <Input
          placeholder="Search for a place..."
          value={query}
          onChange={handleSearchChange}
        />
        {suggestions.length > 0 && (
          <Box
            position="absolute"
            top="100%"
            left={0}
            right={0}
            bg="white"
            shadow="md"
            borderRadius="md"
            maxH="150px"
            overflowY="auto"
            zIndex="10"
          >
            {suggestions.map((sug, index) => (
              <Box
                key={index}
                p={2}
                _hover={{ bg: 'gray.100' }}
                cursor="pointer"
                onClick={() => handleSuggestionClick(sug)}
              >
                {sug.display_name}
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <Button onClick={handleLocateMe} colorScheme="blue" size="sm" alignSelf="flex-start">
        Use Current Location
      </Button>

      <Box position="relative" w="100%" h="400px" borderRadius="md" overflow="hidden">
        <Box ref={mapRef} w="100%" h="100%" />
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -100%)"
          pointerEvents="none"
          zIndex={500}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
            width="40"
            alt="center pin"
          />
        </Box>
      </Box>

      <Box>
        <Text fontWeight="bold">Latitude: {lat}</Text>
        <Text fontWeight="bold">Longitude: {lng}</Text>
        <Text fontWeight="bold">
          Address: {loading ? <Spinner size="xs" ml={2} /> : address}
        </Text>
      </Box>
    </VStack>
  );
};

export default AddLocationModal;
