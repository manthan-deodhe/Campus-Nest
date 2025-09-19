import React, { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import {
  Heading,
  FormControl,
  FormLabel,
  Input,
  Button,
  VStack,
  HStack,
  useToast,
  SimpleGrid,
  Spinner,
  Flex,
  Spacer
} from '@chakra-ui/react';
import { getUser, updateUser } from '../Services/UserService';
import ChangePasswordModal from './ChangePasswordModal';
import Cookies from 'universal-cookie';
import Wallet from './Wallet';

const VerifierMyAccount = () => {
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    emailId: '',
    phoneNumber: '',
    userType: '',
  });
  const [originalUser, setOriginalUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toast = useToast();
  const cookies = new Cookies();
  const token = cookies.get("token");
  const userId = token ? jwtDecode(token).id : null;

  useEffect(() => {
    const fetchUser = async () => {
      if (!userId) return;
      try {
        const response = await getUser(userId);
        setUser(response.data);
        setOriginalUser(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
        toast({ title: "Error fetching user data", status: "error", duration: 3000 });
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [toast, userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phoneNumber') {
      if (/^\d*$/.test(value) && value.length <= 10) {
        setUser((prev) => ({ ...prev, [name]: value }));
      }
    } else {
      setUser((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedFields = {};

    for (const key in user) {
      if (user[key] !== originalUser[key]) {
        updatedFields[key] = user[key];
      }
    }

    try {

      await updateUser(userId, updatedFields);
      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error updating user data:", error);
      toast({
        title: "Error Updating Profile",
        description: "There was an error updating your profile.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  if (loading) {
    return <Spinner size="xl" />;
  }

  return (
    <>
      <Flex>
        <Heading as='h2' size='lg' pl={3} color='#271b25'>
          My Account
        </Heading>
        <Spacer />
        <Wallet
          userId={userId}
        />
      </Flex>

      <VStack as="form" spacing={4} align="stretch" onSubmit={handleSubmit} paddingLeft={4} mt={4}>
        <SimpleGrid columns={2} spacing={4}>
          <FormControl isRequired>
            <FormLabel><b>First Name</b></FormLabel>
            <Input
              name="firstName"
              value={user.firstName}
              placeholder="Enter your First Name"
              onChange={handleChange}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel><b>Last Name</b></FormLabel>
            <Input
              name="lastName"
              value={user.lastName}
              placeholder="Enter your Last Name"
              onChange={handleChange}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={2} spacing={4}>
          <FormControl isRequired>
            <FormLabel><b>Email</b></FormLabel>
            <Input
              type="emailId"
              name="emailId"
              value={user.emailId}
              placeholder="Enter your Email"
              onChange={handleChange}
              readOnly
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel><b>Phone Number</b></FormLabel>
            <Input
              name="phoneNumber"
              value={user.phoneNumber}
              placeholder="Enter 10-digit phone number"
              onChange={handleChange}
              maxLength={10}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={2} spacing={4}>
          <FormControl isRequired>
            <FormLabel><b>User Type</b></FormLabel>
            <Input
              name="userType"
              value={user.userType}
              readOnly
            />
          </FormControl>
        </SimpleGrid>

        <ChangePasswordModal userId={userId} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        <HStack spacing={4} mt={2} justifyContent="space-between">
          <Button colorScheme="red" onClick={() => setIsModalOpen(true)}>
            Change Password
          </Button>

          <HStack spacing={4}>
            <Button colorScheme="blue" type="submit">
              Save Changes
            </Button>
            <Button
              colorScheme="gray"
              variant="outline"
              onClick={() => setUser(originalUser)}
            >
              Cancel
            </Button>
          </HStack>
        </HStack>
      </VStack>
    </>
  );
};

export default VerifierMyAccount;
