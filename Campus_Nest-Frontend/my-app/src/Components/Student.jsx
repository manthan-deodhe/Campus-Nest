import React from "react";
import { Box, useDisclosure } from "@chakra-ui/react";
import { Outlet } from "react-router";
import StudentSidebar from "./StudentSidebar";

const Student = () => {

    const { isOpen, onClose, onOpen } = useDisclosure();

    return (
        <Box backgroundColor="#F3FAFE" minHeight="100vh">

            <StudentSidebar isOpen={isOpen} onClose={onClose} onOpen={onOpen} />

            <Box
                ml={isOpen ? { base: 0, md: "18%" } : { base: 0, md: "5%" }}
                p="5"
            >
                <Outlet />
            </Box>
        </Box>
    );
};

export default Student;