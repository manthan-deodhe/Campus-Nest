import React from "react";
import {
    Box,
    Flex,
    VStack,
    Heading,
    Tabs,
    Text,
    Tab,
    TabPanels,
    TabPanel,
    TabList,
    useMediaQuery,
} from "@chakra-ui/react";
import bgImage from '../Assets/BG.png';
import OwnerScreen from "./OwnerScreen";
import UserScreen from "./UserScreen";
import { useNavigate } from "react-router-dom";


const MainScreen = () => {
    const [isMobile] = useMediaQuery("(max-width: 768px)");
      const navigate = useNavigate();
    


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
            <Box
                position="absolute"
                top="4"
                right="6"
                cursor="pointer"
                bg="transparent"
                px={4}
                py={2}
                borderRadius="md"
                _hover={{ bg: "blue.100", color: "#0f60ae", transform: "scale(1.05)" }}
                transition="all 0.3s ease"
                fontWeight="semibold"
                fontSize="sm"
                onClick={() => {navigate('/adminLogin')}}
            >
                🔐 Click here for Admin Login
            </Box>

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

                    <Box width="100%">
                        <Tabs isFitted variant="soft-rounded" colorScheme="blue">
                            <TabList>
                                <Tab>User/Verifier</Tab>
                                <Tab>Owner</Tab>
                            </TabList>
                            <TabPanels>
                                <TabPanel>
                                    <UserScreen />
                                </TabPanel>
                                <TabPanel>
                                    <OwnerScreen />
                                </TabPanel>
                            </TabPanels>
                        </Tabs>
                    </Box>
                </VStack>
            </Box>
        </Flex>
    );
};

export default MainScreen;
