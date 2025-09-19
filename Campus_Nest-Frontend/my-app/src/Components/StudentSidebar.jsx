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
    Divider,
    useToast
} from "@chakra-ui/react";
import { FaHome, FaUserAlt, FaBars, FaMailBulk, FaPowerOff, FaHeart  } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import ConfirmLogoutModal from './ConfirmLogoutModal'; // make sure the path is correct
import Cookies from 'universal-cookie';
import { useLocation } from 'react-router-dom';
import { PiUserSwitchBold } from "react-icons/pi";
import RequestSwitchToVerifierModal from "./RequestSwitchToVerifierModal";
import { jwtDecode } from 'jwt-decode';
import { requestToSwitchToVerifier } from "../Services/UserService";



function StudentSidebar({ isOpen, onClose, onOpen }) {
    const [activeButton, setActiveButton] = useState("home");
    const [userId, setUserId] = useState(null);
    const [switchToVerifierRequested, setSwitchToVerifierRequested] = useState();
    const navigate = useNavigate();
    const location = useLocation();
    const toast = useToast();


    const {
        isOpen: isConfirmLogoutOpen,
        onClose: onConfirmLogoutClose,
        onOpen: onConfirmLogoutOpen
    } = useDisclosure();

    const {
        isOpen: isConfirmSwitchToVerifierOpen,
        onClose: onConfirmSwitchToVerifierClose,
        onOpen: onConfirmSwitchToVerifierOpen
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

    const handleConfirmRequestSwitchToVerifier = async () => {
        try {
            const response = await requestToSwitchToVerifier(userId);
            // Replace token if returned in response (assuming it's in response.data.token)
            if (response?.data?.token) {
                // Remove old token
                cookies.remove('token', { path: '/' });
    
                // Set new token (non-HttpOnly version, use only if your cookie is accessible)
                cookies.set('token', response.data.token, {
                    path: '/',
                    maxAge: 3 * 24 * 60 * 60, // 3 days
                    sameSite: 'strict',
                    secure: false // set to true in production
                });
            }
    
            toast({
                title: "Request sent successfully.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });

            setSwitchToVerifierRequested(true);    
            onConfirmSwitchToVerifierClose();
    
        } catch (error) {
            console.error('Error sending request:', error);
            toast({
                title: "Error sending request.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        }
    };



    useEffect(() => {
        if (location.pathname.includes("myAccount")) {
            setActiveButton("myAccount");
        } else if (location.pathname.includes("communications")) {
            setActiveButton("communications");
        } else if (location.pathname.includes("likedProperties")) {
            setActiveButton("likedProperties");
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
                if(decodedToken.verifierStatus === 'Requested'){
                    setSwitchToVerifierRequested(true);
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
                        onClick={() => handleNavigation("home", "/student/dashboard")}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />
                    <IconButton
                        icon={<FaUserAlt size={20} color="#FFFFFF" />}
                        bgColor={activeButton === "myAccount" ? "#1E90FF" : "transparent"}
                        variant="ghost"
                        onClick={() => handleNavigation("myAccount", "/student/myAccount")}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />
                    <IconButton
                        icon={<FaMailBulk size={20} color="#FFFFFF" />}
                        variant="ghost"
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                        bgColor={activeButton === "communications" ? "#1E90FF" : "transparent"}
                        onClick={() => handleNavigation("communications", "/student/communications")}
                    />
                    <IconButton
                        icon={<FaHeart size={20} color="#FFFFFF" />}
                        bgColor={activeButton === "likedProperties" ? "#1E90FF" : "transparent"}
                        variant="ghost"
                        onClick={() => handleNavigation("likedProperties", "/student/likedProperties")}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />

                    {/* Spacer pushes the signout button to bottom */}
                    <Spacer />
                    <Divider />



                    <IconButton
                        icon={<PiUserSwitchBold size={20} color="#FFFFFF" />}
                        variant="ghost"
                        onClick={onConfirmSwitchToVerifierOpen}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                        isDisabled={switchToVerifierRequested} // disable when true

                    />

                    <Divider />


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
                                onClick={() => handleNavigation("home", "/student/dashboard")}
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
                                onClick={() => handleNavigation("myAccount", "/student/myAccount")}
                            >
                                Account
                            </Button>
                            <Button
                                leftIcon={<FaMailBulk size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                bgColor={activeButton === "communications" ? "#1E90FF" : "transparent"}
                                onClick={() => handleNavigation("communications", "/student/communications")}
                            >
                                Communications
                            </Button>
                            <Button
                                leftIcon={<FaHeart size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                bgColor={activeButton === "likedProperties" ? "#1E90FF" : "transparent"}
                                onClick={() => handleNavigation("likedProperties", "/student/likedProperties")}
                                
                            >
                                Liked Properties
                            </Button>

                            <Spacer />
                            <Divider />


                            <Button
                                leftIcon={<PiUserSwitchBold size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                onClick={onConfirmSwitchToVerifierOpen}
                                isDisabled={switchToVerifierRequested} // disable when true

                            >
                                Request Switch to Verifier
                            </Button>

                            <Divider />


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

            <RequestSwitchToVerifierModal
                isOpen={isConfirmSwitchToVerifierOpen}
                onClose={onConfirmSwitchToVerifierClose}
                onConfirm={handleConfirmRequestSwitchToVerifier}
            />
        </>
    );
}

export default StudentSidebar;
