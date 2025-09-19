import { useEffect, useState } from 'react';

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
