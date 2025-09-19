import { HStack, Icon, Text } from "@chakra-ui/react";
import { FaStar } from "react-icons/fa";

const Rating = ({ value = 0, max = 5, onClick = () => {}, isDisabled = false }) => {
  return (
    <HStack spacing={1}>
      {[...Array(max)].map((_, i) => (
        <Icon
          as={FaStar}
          key={i}
          cursor={isDisabled ? "not-allowed" : "pointer"}  // Change cursor when disabled
          onClick={isDisabled ? null : () => onClick(i + 1)}  // Disable onClick if disabled
          color={i < value ? "yellow.400" : "gray.300"}
        />
      ))}
      <Text>{value}/{max}</Text>
    </HStack>
  );
};

export default Rating;
