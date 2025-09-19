import { useState, useMemo, useEffect } from "react";
import {
    Drawer,
    DrawerBody,
    DrawerHeader,
    DrawerContent,
    Button,
    VStack,
    IconButton,
    Box,
    HStack,
    Text,
    Spacer,
    useDisclosure,
} from "@chakra-ui/react";
import { FaHome, FaBars, FaPowerOff, FaUserAlt, FaHistory } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import ConfirmLogoutModal from './ConfirmLogoutModal'; // make sure the path is correct
import Cookies from 'universal-cookie';
import { useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';



function VerifierSidebar({ isOpen, onClose, onOpen }) {
    const [activeButton, setActiveButton] = useState("home");
    const [userId, setUserId] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();


    const {
        isOpen: isConfirmLogoutOpen,
        onClose: onConfirmLogoutClose,
        onOpen: onConfirmLogoutOpen
    } = useDisclosure();



    const cookies = useMemo(() => new Cookies(), []);



    const handleNavigation = (buttonId, path) => {
        setActiveButton(buttonId);
        navigate(path);
        onClose(); // Close drawer after navigation
    };


    const handleConfirmLogout = () => {
        onConfirmLogoutClose();
        cookies.remove('token', { path: '/' });
        navigate('/');

    };



    useEffect(() => {
        if (location.pathname.includes("myAccount")) {
            setActiveButton("myAccount");
        } else if (location.pathname.includes("history")) {
            setActiveButton("history");
        } else {
            setActiveButton("home");
        }
    }, [location.pathname]);

    useEffect(() => {
        const token = cookies.get('token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                if (decodedToken?.id) {
                    setUserId(decodedToken.id);
                }
            } catch (error) {
                console.error('Failed to decode token:', error);
            }
        }
    }, [cookies]);


    return (
        <>
            {/* Sidebar Menu (Collapsed) */}
            <Box
                position="fixed"
                top="0"
                left="0"
                width="5%"
                height="100vh"
                bg="#000000"
                boxShadow="md"
                display="flex"
                flexDirection="column"
                alignItems="center"
                p={4}
                zIndex={1}
            >
                {/* Open Sidebar Button */}
                <IconButton
                    icon={<FaBars size={20} color="#FFFFFF" />}
                    variant="ghost"
                    aria-label="Open Sidebar"
                    onClick={onOpen}
                    mb={4}
                    _hover={{ bg: "#1E90FF" }}
                    borderRadius="full"
                />

                <VStack spacing={4} height="100vh" py={4}>
                    {/* Top buttons */}
                    <IconButton
                        icon={<FaHome size={20} color="#FFFFFF" />}
                        bgColor={activeButton === "home" ? "#1E90FF" : "transparent"}
                        variant="ghost"
                        onClick={() => handleNavigation("home", "/verifier/dashboard")}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />
                    <IconButton
                        icon={<FaUserAlt size={20} color="#FFFFFF" />}
                        bgColor={activeButton === "myAccount" ? "#1E90FF" : "transparent"}
                        variant="ghost"
                        onClick={() => handleNavigation("myAccount", "/verifier/myAccount")}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />
                    <IconButton
                        icon={<FaHistory size={20} color="#FFFFFF" />}
                        bgColor={activeButton === "history" ? "#1E90FF" : "transparent"}
                        variant="ghost"
                        onClick={() => handleNavigation("history", "/verifier/history")}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />



                    <Spacer />



                    {/* Signout button at bottom */}
                    <IconButton
                        icon={<FaPowerOff size={20} color="#FFFFFF" />}
                        variant="ghost"
                        onClick={onConfirmLogoutOpen}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />
                </VStack>
            </Box>

            {/* Full Sidebar Drawer */}
            <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
                <DrawerContent bgColor={"#000"} maxW="18%">
                    <DrawerHeader borderBottomWidth="1px" ml={-3}>
                        <HStack spacing={2}>
                            <IconButton
                                icon={<FaBars size={20} color="#FFFFFF" />}
                                variant="ghost"
                                aria-label="Close Sidebar"
                                onClick={onClose}
                                _hover={{ bg: "#1E90FF" }}
                                borderRadius="full"
                            />
                            <Text color={'white'}>Campus Nest</Text>
                        </HStack>
                    </DrawerHeader>

                    <DrawerBody overflowY="auto" p={0}>
                        <VStack align="start" spacing={4} height="100%" py={4} px={2}>
                            {/* Top buttons */}
                            <Button
                                leftIcon={<FaHome size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                bgColor={activeButton === "home" ? "#1E90FF" : "transparent"}
                                onClick={() => handleNavigation("home", "/verifier/dashboard")}
                            >
                                Home
                            </Button>
                            <Button
                                leftIcon={<FaUserAlt size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                bgColor={activeButton === "myAccount" ? "#1E90FF" : "transparent"}
                                onClick={() => handleNavigation("myAccount", "/verifier/myAccount")}
                            >
                                My Account
                            </Button>
                            <Button
                                leftIcon={<FaHistory size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                bgColor={activeButton === "history" ? "#1E90FF" : "transparent"}
                                onClick={() => handleNavigation("history", "/verifier/history")}
                            >
                                History
                            </Button>

                            <Spacer />


                            {/* Log Out button */}
                            <Button
                                leftIcon={<FaPowerOff size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                onClick={onConfirmLogoutOpen}
                            >
                                Log Out
                            </Button>
                        </VStack>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>

            {/* Confirm Logout Modal */}
            <ConfirmLogoutModal
                isOpen={isConfirmLogoutOpen}
                onClose={onConfirmLogoutClose}
                onConfirm={handleConfirmLogout}
            />
        </>
    );
}

export default VerifierSidebar;
