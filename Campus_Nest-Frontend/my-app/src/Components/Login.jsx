import React, { useState, useMemo } from 'react';
import {
  Box,
  VStack,
  FormControl,
  FormLabel,
  Input,
  Button,
  InputGroup,
  InputRightElement,
  useToast
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../Services/UserService';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import PulseLoader from "react-spinners/PulseLoader";
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';


const Login = ({ handleSwitchSignup, userType }) => {
  const [emailId, setemailId] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const cookies = useMemo(() => new Cookies(), []);
  const toast = useToast();
  const navigate = useNavigate();

  const handleClickShow = () => setShow(!show);

  const handleUserVerifierLogin = async () => {
    setLoading(true);
    try {
      const user = {
        emailId,
        password,
        userType
      };
      const response = await loginUser(user);

      if (response.status === 200) {
        const { token } = response.data;
        cookies.set('token', token, { path: '/' });

        // Decode token to extract userType
        const decoded = jwtDecode(token);
        const decodedUserType = decoded.userType;

        // Navigate based on decoded userType
        if (decodedUserType === 'User') {
          navigate('/Student');
        } else if (decodedUserType === 'Owner') {
          navigate('/owner/dashboard');
        } else if (decodedUserType === 'Verifier') {
          navigate('/verifier');
        }
      } else {
        toast({
          title: "Login Failed",
          description: "Please check your credentials.",
          status: "error",
          duration: 3000,
          position: "bottom",
          isClosable: true
        });
      }
    } catch (error) {
      if (error.response) {
        switch (error.response.status) {
          case 400:
            toast({
              title: `You are not ${userType}`,
              description: `The Credentials are not for ${userType}`,
              status: "error",
              duration: 3000,
              position: "bottom",
              isClosable: true
            });
            break;
          case 403:
            toast({
              title: "User is Blocked",
              description: "Contact with Admin",
              status: "error",
              duration: 3000,
              position: "bottom",
              isClosable: true
            });
            break;
          case 404:
            toast({
              title: "User Not Found",
              description: "Check Your Email",
              status: "error",
              duration: 3000,
              position: "bottom",
              isClosable: true
            });
            break;
          default:
            toast({
              title: "An error occurred",
              description: "Please try again later",
              status: "error",
              duration: 3000,
              position: "bottom",
              isClosable: true
            });
        }
      } else {
        toast({
          title: "Network error",
          description: "Please check your connection.",
          status: "error",
          duration: 3000,
          position: "bottom",
          isClosable: true
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async () => {
    setLoading(true);
    try {
      const user = {
        emailId,
        password,
        userType
      }
      console.log("Logging in as Admin with:", user);

      const response = await loginUser(user);


      // Check the status and navigate accordingly
      if (response.status === 200) {
        const { token } = response.data;
        cookies.set('token', token, { path: '/' }); // Set the token correctly with path

        navigate('/admin');

      } else {
        toast({
          title: "Login Failed",
          description: "Please check your credentials.",
          status: "error",
          duration: 3000,
          position: "bottom",
          isClosable: true
        });
      }
    } catch (error) {
      if (error.response) {
        switch (error.response.status) {
          case 404:
            toast({
              title: "User Not Found",
              description: "Check Your Email",
              status: "error",
              duration: 3000,
              position: "bottom",
              isClosable: true
            });
            break;
          default:
            toast({
              title: "An error occurred",
              description: "Please try again later",
              status: "error",
              duration: 3000,
              position: "bottom",
              isClosable: true
            });
        }
      } else {
        toast({
          title: "Network error",
          description: "Please check your connection.",
          status: "error",
          duration: 3000,
          position: "bottom",
          isClosable: true
        });
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <div>
      <VStack spacing={1} width="100%">
        <Box width="100%">
          <FormControl id="emailId" isRequired>
            <FormLabel>Email Address</FormLabel>
            <Input
              type="emailId"
              value={emailId}
              onChange={e => setemailId(e.target.value)}
              placeholder="Enter your email"
            />
          </FormControl>

          <FormControl mt={2} id="password" isRequired>
            <FormLabel>Password</FormLabel>
            <InputGroup>
              <Input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              <InputRightElement width="4.5rem">
                <Button h="1.75rem" size="sm" onClick={handleClickShow}
                  backgroundColor='transparent'
                  _hover='null'
                >
                  {show ? <FaEye size={19} /> : <FaEyeSlash size={19} />}
                </Button>
              </InputRightElement>
            </InputGroup>
          </FormControl>

          <Button
            mt={4}
            onClick={(userType === 'Admin') ? handleAdminLogin : handleUserVerifierLogin}
            colorScheme="blue"
            width="100%"
          >
            {loading ? <PulseLoader size={10} color="white" /> : "Login"}
          </Button>
        </Box>

        {!(userType === 'Admin') && (
          <Box mt={2} display="div" divDirection="column" alignItems="center">
            <Box>
              New to us?{' '}
              <Button color="#271b25" variant="link" onClick={() => { handleSwitchSignup() }}>
                SIGNUP
              </Button>
            </Box>
            <Box>
              <Button colorScheme="red" variant="link" onClick={() => navigate('/resetPassword')}>
                FORGOT PASSWORD
              </Button>
            </Box>
          </Box>
        )}

      </VStack>
    </div>
  );
};

export default Login;
