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
import { getUsers, getUser, blockUser, unBlockUser } from '../Services/UserService';
import { sendEmail } from '../Services/MailService';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';
import { MdBlock } from "react-icons/md";
import { GoVerified } from "react-icons/go";


const AdminUserList = () => {
    const [users, setUsers] = useState();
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



    const handleSendEmail = async ({ shouldBlock, user }) => {
        const blockSubject = `🚫 Your Access Has Been Temporarily Suspended — Please Review`;
        const blockHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #fff5f5; padding: 30px; border-left: 6px solid #e53935; color: #2c2c2c;">
          <h2 style="color: #e53935; font-size: 24px;">🚫 Access Restricted — Action Required</h2>
      
          <p style="font-size: 17px; margin-top: 16px;">
            Dear <strong>User</strong>,
          </p>
      
          <p style="font-size: 16px; line-height: 1.6;">
            We've temporarily <strong style="color: #e53935;">restricted your account</strong> due to activities that may not align with our platform's values. Our commitment to fairness, honesty, and trust means we must ensure all users follow our community standards.
          </p>
      
          <div style="background-color: #ffecec; border: 1px solid #f3c0c0; padding: 16px; margin: 24px 0; border-radius: 6px;">
            <p style="font-size: 16px; margin-bottom: 10px;"><strong>⚠️ Why this happened:</strong></p>
            <ul style="margin-left: 20px; font-size: 15px; line-height: 1.7;">
              <li>📌 Duplicate or spam property listings</li>
              <li>📉 Misleading or fake ratings</li>
              <li>💰 Attempts to bribe verifiers</li>
              <li>🔍 Unfair reviews as a verifier</li>
              <li>🎭 Falsely claiming ownership of properties</li>
              <li>🚫 Any breach of our platform’s community policies</li>
            </ul>
          </div>
      
          <p style="font-size: 16px;">
            If you believe this was a misunderstanding or wish to file an appeal, we're here to help. Please get in touch with our administrator:
          </p>
      
          <p style="font-size: 16px; margin: 12px 0; color: #000;">
            📩 <strong>Contact:</strong> <a href="mailto:${admin.emailId}?subject=Account%20Blocked%20Appeal%20Request" style="color: #e53935; text-decoration: none;">${admin.emailId}</a>

          </p>
      
          <p style="font-size: 14px; color: #555; margin-top: 30px;">
            Let's work together to keep our community safe, honest, and helpful. Thank you for your understanding. 🌟
          </p>
        </div>
      `;

        const unblockSubject = `🎉 Your Access Has Been Restored — Welcome Back!`
        const unblockHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #e8fdf1; padding: 32px; border-left: 6px solid #43a047; color: #1b1b1b;">
        <h2 style="color: #2e7d32; font-size: 26px; margin-bottom: 10px;">🎉 Good News! You're Back In</h2>
    
        <p style="font-size: 17px; margin-top: 16px;">
          Hey <strong>User</strong>,
        </p>
    
        <p style="font-size: 16px; line-height: 1.7;">
          After revisiting your account activity and giving it another careful look, we’re happy to say that your access has been <strong style="color: #2e7d32;">officially restored</strong>. 🙌
        </p>
    
        <div style="background-color: #ffffff; border: 1px solid #b9e4c9; padding: 16px 20px; margin: 24px 0; border-radius: 8px;">
          <p style="font-size: 16px; margin: 0;">✅ Your account is now <strong>active and ready</strong> for use.</p>
          <p style="font-size: 15px; margin-top: 8px;">Feel free to jump right back in and continue where you left off.</p>
        </div>
    
        <p style="font-size: 16px;">
          We truly appreciate your patience and understanding during the review process. Our goal is always to create a trusted and respectful environment for everyone.
        </p>
    
    
        <div style="text-align: center; margin-top: 30px;">
          <a href="http://localhost:3000/" style="background-color: #2e7d32; color: #fff; padding: 12px 24px; font-size: 16px; border-radius: 5px; text-decoration: none;">
            🚀 Go to Dashboard
          </a>
        </div>
    
        <p style="font-size: 14px; color: #555; margin-top: 40px; text-align: center;">
          Welcome back — we’re glad to have you with us again! 🌟
        </p>
        </div>
        `;

        const emailContent = {
            email: user.emailId,
            subject: shouldBlock ? blockSubject : unblockSubject,
            html: shouldBlock ? blockHtml : unblockHtml
        }
        try {
            await sendEmail(emailContent);
        } catch (error) {
            console.error('Error sending email:', error);
            toast({
                title: "Error sending email.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });

        } finally {
            fetchUsers();
        }
    }

    const handleBlockProperty = async (user) => {
        try {
            await blockUser(user.id);
            fetchUsers();
            await handleSendEmail({
                shouldBlock: true,
                user: user
            })
            toast({
                title: "User Blocked successfully.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (error) {
            console.error('Error blocking user:', error);
            toast({
                title: "Error blocking user.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } 
    }
    const handleUnBlockProperty = async (user) => {
        try {
            await unBlockUser(user.id);
            fetchUsers();
            await handleSendEmail({
                shouldBlock: false,
                user: user
            })
            toast({
                title: "User unblocked successfully.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (error) {
            console.error('Error unblocking user:', error);
            toast({
                title: "Error unblocking user.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        }
    }



    const fetchUsers = async () => {
        try {
            const response = await getUsers();
            setUsers(response.data);

            console.log("Fetched requests:", response.data);

        } catch (error) {
            console.error('Failed to fetch requests:', error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [])
    return (
        <>
            <Flex mb={4}>
                <Heading as='h2' size='xl' pl={3} color='#271b25'>
                    Users List
                </Heading>
                <Spacer />
            </Flex>

            <TableContainer>
                <Table variant='striped' colorScheme='blue'>
                    <Thead>
                        <Tr>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3}>User Name</Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3}>User Email</Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w={'15%'}>User Role</Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w={'15%'}>Actions</Th>
                            <Th fontFamily="Poppins" color="black" fontSize="lg" py={3} w={'20%'}>Created Date</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {users?.length === 0 ? (
                            <Tr>
                                <Td textAlign={'center'} colSpan={4}>No user found.</Td>
                            </Tr>
                        ) : (
                            users?.map((user) => (
                                <Tr
                                    key={user.id}
                                >
                                    <Td>{`${user.firstName} ${user.lastName}` || 'No name fetched'}</Td>
                                    <Td>{user.emailId}</Td>
                                    <Td><strong>{user.userType}</strong></Td>
                                    <Td>
                                        <SimpleGrid columns={4} spacing={10} alignItems={'center'}>

                                            <Tooltip label={user.isBlocked ? 'Unblock User' : 'Block User'}
                                                hasArrow placement="top">
                                                <IconButton
                                                    icon={user.isBlocked ? <GoVerified size={30} /> : <MdBlock size={30} />}
                                                    variant="ghost"
                                                    _hover={{
                                                        bg: user.isBlocked ? 'green.500' : 'red.500',
                                                        color: "#FFFFFF",
                                                    }}
                                                    color={user.isBlocked ? 'green.500' : 'red.500'}
                                                    borderRadius="full"
                                                    onClick={() => user.isBlocked ? handleUnBlockProperty(user) : handleBlockProperty(user)}
                                                    size="md"
                                                />
                                            </Tooltip>


                                        </SimpleGrid>


                                    </Td>

                                    <Td>
                                        {new Date(user.createdAt).toLocaleString('en-GB', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                            hour12: true,
                                        })}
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

export default AdminUserList