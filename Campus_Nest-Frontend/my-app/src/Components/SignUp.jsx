import React, { useState } from "react";
import {
    Box,
    VStack,
    FormControl,
    FormLabel,
    Input,
    InputGroup,
    InputLeftAddon,
    Button,
    SimpleGrid,
    useToast,
    InputRightElement
} from "@chakra-ui/react";
import { createUser } from "../Services/UserService";
import { sendEmail } from "../Services/MailService";
import { FaEye, FaEyeSlash } from "react-icons/fa";


const SignUp = ({ handleSwitchLogin, userType }) => {
    const [firstName, setFirstName] = useState();
    const [lastName, setLastName] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [confirmPassword, setConfirmPassword] = useState();
    const [phoneNumber, setPhoneNumber] = useState();

    const [show, setShow] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const toast = useToast()

    const handleClickShow = () => setShow(!show);

    const handleClickShowConfirm = () => setShowConfirm(!showConfirm);

    const handleSignup = async () => {
        if (!firstName || !lastName || !email || !password || !confirmPassword || !phoneNumber) {
            toast({
                title: "Error",
                description: "All fields are required!",
                status: "error",
                duration: 3000,
                position: "bottom",
                isClosable: true
            });
            return;
        }
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            toast({
                title: "Invalid email",
                description: "Check your email",
                status: "warning",
                duration: 3000,
                position: "bottom",
                isClosable: true
            });
            return;
        }


        if (password !== confirmPassword) {
            toast({
                title: "Error",
                description: "Passwords do not match!",
                status: "error",
                duration: 3000,
                position: "bottom",
                isClosable: true
            });
            return;
        }

        if (phoneNumber.length !== 10) {
            toast({
                title: "Error",
                description: "Phone number must be 10 digits long!",
                status: "error",
                duration: 3000,
                position: "bottom",
                isClosable: true
            });
            return;
        }

        const user = {
            firstName,
            lastName,
            emailId: email,
            password,
            phoneNumber,
            userType
        };

        try {
            await createUser(user);
            const emailContent = {
                email: email,
                subject: "Welcome to Campus Nest"
            };
            await sendEmail(emailContent);
            toast({
                title: "Success",
                description: "User Created Successfully",
                status: "success",
                duration: 3000,
                position: "bottom",
                isClosable: true
            });
            handleSwitchLogin();
        } catch (error) {
            if (error.response?.status === 409) {
                toast({
                    title: "User Already Exists",
                    description: "Try Login User",
                    status: "error",
                    duration: 3000,
                    position: "bottom",
                    isClosable: true
                });
                return;
            }

            toast({
                title: "Error",
                description: error.message || "Something went wrong!",
                status: "error",
                duration: 3000,
                position: "bottom",
                isClosable: true
            });
        }
    };


    return (
        <>
            <Box>
                <VStack spacing={1} width="100%">
                    <Box
                        width="100%"
                        maxHeight="43vh"
                        overflowY="auto"
                        css={{
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                        }}
                        sx={{
                            "&::-webkit-scrollbar": {
                                display: "none",
                            },
                        }}
                    >

                        <SimpleGrid columns={2} spacing={4}>
                            <Box>
                                <FormControl isRequired>
                                    <FormLabel>First Name</FormLabel>
                                    <Input
                                        type="text"
                                        placeholder="Enter your First Name"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />
                                </FormControl>

                            </Box>

                            <Box>
                                <FormControl isRequired>
                                    <FormLabel>Last Name</FormLabel>
                                    <Input
                                        type="text"
                                        placeholder="Enter your Last Name"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />
                                </FormControl>
                            </Box>
                        </SimpleGrid>


                        <FormControl mt={2} isRequired>
                            <FormLabel>Email Address</FormLabel>
                            <Input
                                type="email"
                                placeholder="Enter your Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </FormControl>

                        <FormControl mt={2} isRequired>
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

                        <FormControl mt={2} isRequired>
                            <FormLabel>Confirm Password</FormLabel>
                            <InputGroup>
                                <Input
                                    type={showConfirm ? 'text' : 'password'}
                                    value={confirmPassword}
                                    onChange={e => setConfirmPassword(e.target.value)}
                                    placeholder="Confirm your password"
                                />
                                <InputRightElement width="4.5rem">
                                    <Button h="1.75rem" size="sm" onClick={handleClickShowConfirm}
                                        backgroundColor='transparent'
                                        _hover='null'
                                    >
                                        {showConfirm ? <FaEye size={19} /> : <FaEyeSlash size={19} />}
                                    </Button>
                                </InputRightElement>
                            </InputGroup>
                        </FormControl>

                        <FormControl mt={2} isRequired>
                            <FormLabel>Phone Number</FormLabel>
                            <InputGroup>
                                <InputLeftAddon>+91</InputLeftAddon>
                                <Input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                />
                            </InputGroup>
                        </FormControl>

                    </Box>


                    <Button mt={2} colorScheme="blue" width="100%" onClick={handleSignup}>
                        Signup
                    </Button>

                    <Box mt={2} display="flex" flexDirection="column" alignItems="center">
                        <Box>
                            Already have an account?{' '}
                            <Button color="#271b25" variant="link" onClick={() => { handleSwitchLogin() }}>
                                LOGIN
                            </Button>
                        </Box>
                    </Box>

                </VStack>
            </Box>
        </>

    );
};

export default SignUp;
