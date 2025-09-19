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
    useDisclosure
} from "@chakra-ui/react";
import { FaHome, FaUserAlt, FaBars, FaMailBulk, FaPowerOff } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import ConfirmLogoutModal from './ConfirmLogoutModal'; // make sure the path is correct
import Cookies from 'universal-cookie';
import { useLocation } from 'react-router-dom';


function OwnerSidebar({ isOpen, onClose, onOpen }) {
    const [activeButton, setActiveButton] = useState("home");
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
        cookies.remove('token', { path: '/' }); // <-- specify the path
        navigate("/");
    };

    useEffect(() => {
        if (location.pathname.includes("myAccount")) {
            setActiveButton("myAccount");
        } else if (location.pathname.includes("communications")) {
            setActiveButton("communications");
        } else {
            setActiveButton("home");
        }
    }, [location.pathname]);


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
                        onClick={() => handleNavigation("home", "/owner/dashboard")}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />
                    <IconButton
                        icon={<FaUserAlt size={20} color="#FFFFFF" />}
                        bgColor={activeButton === "myAccount" ? "#1E90FF" : "transparent"}
                        variant="ghost"
                        onClick={() => handleNavigation("myAccount", "/owner/myAccount")}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />
                    <IconButton
                        icon={<FaMailBulk size={20} color="#FFFFFF" />}
                        bgColor={activeButton === "communications" ? "#1E90FF" : "transparent"}
                        variant="ghost"
                        onClick={() => handleNavigation("communications", "/owner/communications")}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />

                    {/* Spacer pushes the signout button to bottom */}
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
                <DrawerContent bgColor={"#000"} maxW="13%">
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
                                onClick={() => handleNavigation("home", "/owner/dashboard")}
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
                                onClick={() => handleNavigation("myAccount", "/owner/myAccount")}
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
                                onClick={() => handleNavigation("communications", "/owner/communications")}
                            >
                                Contact Us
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

export default OwnerSidebar;
