import React from "react";
import { Box, useDisclosure } from "@chakra-ui/react";
import { Outlet } from "react-router"
import OwnerSidebar from './OwnerSidebar'


const Owner = () => {
  const { isOpen, onClose, onOpen } = useDisclosure();

  return (
    <Box backgroundColor="#F3FAFE" minHeight="100vh">

      <OwnerSidebar isOpen={isOpen} onClose={onClose} onOpen={onOpen} />

      <Box
        ml={isOpen ? { base: 0, md: "13%" } : { base: 0, md: "5%" }}
        p="5"
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default Owner;
