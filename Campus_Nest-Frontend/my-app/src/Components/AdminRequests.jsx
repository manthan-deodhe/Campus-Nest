import React, { useState, useEffect, useMemo } from 'react'
import {
  Flex,
  Heading,
  Spacer,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Tooltip,
  IconButton,
  SimpleGrid,
  useToast
} from '@chakra-ui/react';
import { getAllRequestedUsers, getUser, sendEmailForRequest, confirmSwitchToVerifier, rejectSwitchToVerifier } from '../Services/UserService';
import { sendRequestEmailToSwitchToVerifier } from '../Services/MailService';
import { IoIosSend } from "react-icons/io";
import { MdBlock } from "react-icons/md";
import { GoVerified } from "react-icons/go";
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';


const AdminRequests = () => {
  const [requests, setRequests] = useState();
  const [admin, setAdmin] = useState();
  const cookies = useMemo(() => new Cookies(), []);
  const toast = useToast();



  useEffect(() => {
    const fetchAdmin = async () => {
      const token = cookies.get('token');
      if (token) {
        try {
          const decodedToken = jwtDecode(token);
          const userId = decodedToken?.id;
          const response = await getUser(parseInt(userId));
          setAdmin(response.data);
        } catch (error) {
          console.error('Failed to decode token:', error);
        }
      }
    };

    fetchAdmin();
  }, [cookies]);



  const handleSendEmailRequest = async (user) => {
    const emailContent = {
      email: user.emailId,
      adminEmail: admin.emailId
    }
    try {
      await sendEmailForRequest(user.id);
      await sendRequestEmailToSwitchToVerifier(emailContent);

      toast({
        title: "Email sent successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });


    } catch (error) {
      console.error('Error sending email:', error);
      toast({
        title: "Error sending email.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });

    } finally {
      fetchRequests();
    }
  }

  const handleConfirmSwitchToVerifier = async (user) => {
    try {
      await confirmSwitchToVerifier(user.id);

      toast({
        title: "User switched to Verifier",
        status: "success",
        duration: 3000,
        isClosable: true,
      });


    } catch (error) {
      console.error('Error switching:', error);
      toast({
        title: "Error switching.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });

    } finally {
      fetchRequests();
    }
  }

  const handleRejectSwitchToVerifier = async (user) => {
    try {
      await rejectSwitchToVerifier(user.id);

      toast({
        title: "User switched to Verifier",
        status: "success",
        duration: 3000,
        isClosable: true,
      });


    } catch (error) {
      console.error('Error switching:', error);
      toast({
        title: "Error switching.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });

    } finally {
      fetchRequests();
    }
  }

  const fetchRequests = async () => {
    try {
      const response = await getAllRequestedUsers();
      setRequests(
        response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      );

      console.log("Fetched requests:", response.data);

    } catch (error) {
      console.error('Failed to fetch requests:', error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, [])
  return (
    <>
      <Flex mb={4}>
        <Heading as='h2' size='xl' pl={3} color='#271b25'>
          Role Change Requests
        </Heading>
        <Spacer />
      </Flex>

      <TableContainer>
        <Table variant='striped' colorScheme='blue'>
          <Thead>
            <Tr>
              <Th fontFamily="Poppins" color="black" fontSize="lg" py={3}>User</Th>
              <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w={'35%'}>Request</Th>
              <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w={'20%'}>Requested Date</Th>
              <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w={'15%'}>Actions</Th>
            </Tr>
          </Thead>
          <Tbody>
            {requests?.length === 0 ? (
              <Tr>
                <Td textAlign={'center'} colSpan={4}>No Requests found.</Td>
              </Tr>
            ) : (
              requests?.map((request) => (
                <Tr
                  key={request.id}
                >
                  <Td>{`${request.firstName} ${request.lastName}` || 'Property Name'}</Td>
                  <Td>{`Switch the User role to Verifier for userId : ${request.id}`}</Td>

                  <Td>
                    {new Date(request.updatedAt).toLocaleString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true,
                    })}
                  </Td>
                  <Td>
                    <SimpleGrid columns={4} spacing={5}>
                      <Tooltip label="Send Mail" hasArrow placement="top">
                        <IconButton
                          icon={<IoIosSend size={30} />}
                          variant="ghost"
                          aria-label="Block"
                          _hover={{
                            bg: "black",
                            color: "#FFFFFF",
                          }}
                          color="black"
                          borderRadius="full"
                          onClick={() => handleSendEmailRequest(request)}
                          size="md"
                          isDisabled={request.isEmailSent}
                        />
                      </Tooltip>

                      <Tooltip label="Accept The Request" hasArrow placement="top">
                        <IconButton
                          icon={<GoVerified size={30} />}
                          variant="ghost"
                          aria-label="Block"
                          _hover={{
                            bg: "black",
                            color: "#FFFFFF",
                          }}
                          color="black"
                          borderRadius="full"
                          onClick={() => handleConfirmSwitchToVerifier(request)}
                          size="md"
                        />
                      </Tooltip>

                      <Tooltip label="Reject the Request" hasArrow placement="top">
                        <IconButton
                          icon={<MdBlock size={30} />}
                          variant="ghost"
                          aria-label="Block"
                          _hover={{
                            bg: "black",
                            color: "#FFFFFF",
                          }}
                          color="black"
                          borderRadius="full"
                          onClick={() => handleRejectSwitchToVerifier(request)}
                          size="md"
                        />
                      </Tooltip>

                    </SimpleGrid>


                  </Td>
                </Tr>
              ))
            )}
          </Tbody>
        </Table>
      </TableContainer>
    </>
  )
}

export default AdminRequests