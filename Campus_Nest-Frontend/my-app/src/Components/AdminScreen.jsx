import React from "react";
import {
    Box,
    Flex,
    VStack,
    Heading,
    Text,
    useMediaQuery
} from "@chakra-ui/react";
import bgImage from '../Assets/BG.png';
import Login from "./Login";


const AdminScreen = () => {
    const [isMobile] = useMediaQuery("(max-width: 768px)");

    return (
        <Flex
            flexDirection="column"
            maxWidth="100vw"
            width="100%"
            maxHeight="100vh"
            minHeight="100vh"
            backgroundImage={isMobile ? "none" : `url(${bgImage})`}
            backgroundColor={isMobile ? "#e8f7fe" : "transparent"}
            backgroundSize="cover"
            backgroundPosition="center"
            justifyContent="center"
            alignItems="center"
            p={0}
            overflowY="auto"
        >

            {/* Right Section */}
            <Box
                width={isMobile ? "100%" : "50%"}
                marginLeft={isMobile ? "0" : "50%"}
                alignSelf="center"
                justifyContent="center"
                position="absolute"
                top="10%"
            >
                <VStack spacing={1} width={isMobile ? "90%" : "80%"} mx="auto">
                    <Heading letterSpacing="2px" fontSize={isMobile ? "40px" : "50px"} color="#0f60ae">
                        Campus Nest
                    </Heading>
                    <Text color="gray.600" fontSize={isMobile ? "14px" : "17px"}>
                        Where Comfort Meets Convenience !!
                    </Text>

                    <Heading letterSpacing="2px" fontSize={isMobile ? "25px" : "35px"} color="red">
                        Admin Login
                    </Heading>

                    <Box width="100%">
                        <Login
                            userType={'Admin'}
                        />
                    </Box>
                </VStack>
            </Box>
        </Flex>
    );
};

export default AdminScreen;
