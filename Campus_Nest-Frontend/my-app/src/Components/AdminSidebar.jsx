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
    Tooltip
} from "@chakra-ui/react";
import { FaHome, FaBars, FaPowerOff, FaList, FaCheckSquare, FaDollarSign, FaUserAlt } from "react-icons/fa";
import { FaCodePullRequest } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import ConfirmLogoutModal from './ConfirmLogoutModal'; // make sure the path is correct
import Cookies from 'universal-cookie';
import { useLocation } from 'react-router-dom';


function AdminSidebar({ isOpen, onClose, onOpen }) {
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
        if (location.pathname.includes("requests")) {
            setActiveButton("requests");
        } else if (location.pathname.includes("myAccount")) {
            setActiveButton("myAccount");
        } else if (location.pathname.includes("userList")) {
            setActiveButton("userList");
        } else if (location.pathname.includes("verifiersList")) {
            setActiveButton("verifiersList");
        } else if (location.pathname.includes("rewardVerifierRequests")) {
            setActiveButton("rewardVerifierRequests");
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
                <Tooltip label="Open Sidebar" hasArrow placement="right">
                    <IconButton
                        icon={<FaBars size={20} color="#FFFFFF" />}
                        variant="ghost"
                        aria-label="Open Sidebar"
                        onClick={onOpen}
                        mb={4}
                        _hover={{ bg: "#1E90FF" }}
                        borderRadius="full"
                    />
                </Tooltip>


                <VStack spacing={4} height="100vh" py={4}>
                    {/* Top buttons */}

                    <Tooltip label="Home" hasArrow placement="right">
                        <IconButton
                            icon={<FaHome size={20} color="#FFFFFF" />}
                            bgColor={activeButton === "home" ? "#1E90FF" : "transparent"}
                            variant="ghost"
                            onClick={() => handleNavigation("home", "/admin/dashboard")}
                            _hover={{ bg: "#1E90FF" }}
                            borderRadius="full"
                        />
                    </Tooltip>

                    <Tooltip label="My Account" hasArrow placement="right">
                        <IconButton
                            icon={<FaUserAlt size={20} color="#FFFFFF" />}
                            bgColor={activeButton === "myAccount" ? "#1E90FF" : "transparent"}
                            variant="ghost"
                            onClick={() => handleNavigation("myAccount", "/admin/myAccount")}
                            _hover={{ bg: "#1E90FF" }}
                            borderRadius="full"
                        />
                    </Tooltip>


                    <Tooltip label="Role Change Requests" hasArrow placement="right">
                        <IconButton
                            icon={<FaCodePullRequest size={20} color="#FFFFFF" />}
                            bgColor={activeButton === "requests" ? "#1E90FF" : "transparent"}
                            variant="ghost"
                            onClick={() => handleNavigation("requests", "/admin/requests")}
                            _hover={{ bg: "#1E90FF" }}
                            borderRadius="full"
                        />
                    </Tooltip>

                    <Tooltip label="User List" hasArrow placement='right'>
                        <IconButton
                            icon={<FaList size={20} color="#FFFFFF" />}
                            bgColor={activeButton === "userList" ? "#1E90FF" : "transparent"}
                            variant="ghost"
                            onClick={() => handleNavigation("userList", "/admin/userList")}
                            _hover={{ bg: "#1E90FF" }}
                            borderRadius="full"
                        />
                    </Tooltip>

                    <Tooltip label="Verifiers List" hasArrow placement='right'>
                        <IconButton
                            icon={<FaCheckSquare size={20} color="#FFFFFF" />}
                            bgColor={activeButton === "verifiersList" ? "#1E90FF" : "transparent"}
                            variant="ghost"
                            onClick={() => handleNavigation("verifiersList", "/admin/verifiersList")}
                            _hover={{ bg: "#1E90FF" }}
                            borderRadius="full"
                        />
                    </Tooltip>

                    <Tooltip label="Reward Verifier Requests" hasArrow placement='right'>
                        <IconButton
                            icon={<FaDollarSign size={20} color="#FFFFFF" />}
                            bgColor={activeButton === "rewardVerifierRequests" ? "#1E90FF" : "transparent"}
                            variant="ghost"
                            onClick={() => handleNavigation("rewardVerifierRequests", "/admin/rewardVerifierRequests")}
                            _hover={{ bg: "#1E90FF" }}
                            borderRadius="full"
                        />
                    </Tooltip>








                    {/* Spacer pushes the signout button to bottom */}
                    <Spacer />

                    {/* Signout button at bottom */}

                    <Tooltip label="Logout" hasArrow placement='right'>
                        <IconButton
                            icon={<FaPowerOff size={20} color="#FFFFFF" />}
                            variant="ghost"
                            onClick={onConfirmLogoutOpen}
                            _hover={{ bg: "#1E90FF" }}
                            borderRadius="full"
                        />
                    </Tooltip>


                </VStack>
            </Box>

            {/* Full Sidebar Drawer */}
            <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
                <DrawerContent bgColor={"#000"} maxW="18%">
                    <DrawerHeader borderBottomWidth="1px" ml={-3}>
                        <HStack spacing={2}>
                            <Tooltip label="Collapse Sidebar" hasArrow placement='bottom'>
                                <IconButton
                                    icon={<FaBars size={20} color="#FFFFFF" />}
                                    variant="ghost"
                                    aria-label="Close Sidebar"
                                    onClick={onClose}
                                    _hover={{ bg: "#1E90FF" }}
                                    borderRadius="full"
                                />
                            </Tooltip>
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
                                onClick={() => handleNavigation("home", "/admin/dashboard")}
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
                                onClick={() => handleNavigation("myAccount", "/admin/myAccount")}
                            >
                                My Account
                            </Button>
                            <Button
                                leftIcon={<FaCodePullRequest size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                bgColor={activeButton === "requests" ? "#1E90FF" : "transparent"}
                                onClick={() => handleNavigation("requests", "/admin/requests")}
                            >
                                Role Change Requests
                            </Button>
                            <Button
                                leftIcon={<FaList size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                bgColor={activeButton === "userList" ? "#1E90FF" : "transparent"}
                                onClick={() => handleNavigation("userList", "/admin/userList")}
                            >
                                Users List
                            </Button>

                            <Button
                                leftIcon={<FaCheckSquare size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                bgColor={activeButton === "verifiersList" ? "#1E90FF" : "transparent"}
                                onClick={() => handleNavigation("verifiersList", "/admin/verifiersList")}
                            >
                                Verifiers List
                            </Button>
                            <Button
                                leftIcon={<FaDollarSign size={20} />}
                                variant="ghost"
                                width="full"
                                justifyContent="flex-start"
                                color="white"
                                _hover={{ bg: "#1E90FF" }}
                                bgColor={activeButton === "rewardVerifierRequests" ? "#1E90FF" : "transparent"}
                                onClick={() => handleNavigation("rewardVerifierRequests", "/admin/rewardVerifierRequests")}
                            >
                                Reward Verifier Requests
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

export default AdminSidebar;
