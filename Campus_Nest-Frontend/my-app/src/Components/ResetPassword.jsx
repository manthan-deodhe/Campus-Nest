import { useState } from 'react';
import {
    Box,
    Flex,
    VStack,
    Heading,
    Input,
    Button,
    InputGroup,
    Stack,
    InputLeftElement,
    chakra,
    FormControl,
    Text,
    useToast,
    useMediaQuery
} from '@chakra-ui/react';
import { FaUserAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { sendOtp } from '../Services/MailService';
import VerifyOTP from './VerifyOTP';
import bgImage from '../Assets/BG.png';

const CFaUserAlt = chakra(FaUserAlt);

const ResetPassword = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [description, setDescription] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMobile] = useMediaQuery("(max-width: 768px)");
    const toast = useToast();
    const navigate = useNavigate();

    const validateForm = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError('');

        if (!validateForm()) {
            setError('Please enter a valid email.');
            return;
        }

        try {
            const response = await sendOtp({ email });
            if (response.status === 200) {
                setIsModalOpen(true);
                toast({
                    title: 'OTP Sent Successfully',
                    description: 'An OTP has been sent to your email.',
                    status: 'info',
                    duration: 5000,
                    isClosable: true,
                    position: 'top-right',
                    variant: 'left-accent',
                });
            }
        } catch (error) {
            if (error.response?.status === 404) {
                setError('Incorrect email');
                setDescription('Email not found');
            } else {
                setError('An error occurred. Please try again later.');
            }

            toast({
                title: 'Error Sending OTP',
                description: description,
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        }
    };

    return (
        <Flex
            flexDirection="column"
            maxWidth="100vw"
            width="100%"
            maxHeight="100vh"
            minHeight="100vh"
            backgroundImage={isMobile ? "none" : `url(${bgImage})`}
            backgroundColor={isMobile ? "#e8f7fe" : "transparent"}
            backgroundSize="cover"
            backgroundPosition="center"
            justifyContent="center"
            alignItems="center"
            p={0}
            overflowY="auto"
        >
            <Box
                width={isMobile ? "100%" : "50%"}
                marginLeft={isMobile ? "0" : "50%"}
                position="absolute"
                top="10%"
            >
                <VStack spacing={1} width={isMobile ? "90%" : "80%"} mx="auto">
                    <Heading letterSpacing="2px" fontSize={isMobile ? "40px" : "50px"} color="#0f60ae">
                        Campus Nest
                    </Heading>
                    <Text color="gray.600" fontSize={isMobile ? "14px" : "17px"}>
                        Reset your password
                    </Text>
                    <Box width="100%">
                        <form onSubmit={handleResetPassword}>
                            <Stack spacing={4} p="1rem" backgroundColor="whiteAlpha.900" boxShadow="md">
                                <FormControl>
                                    <InputGroup>
                                        <InputLeftElement pointerEvents="none" children={<CFaUserAlt color="gray.300" />} />
                                        <Input
                                            type="email"
                                            placeholder="Email address"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            isRequired
                                        />
                                    </InputGroup>
                                </FormControl>
                                {error && <Text color="red.500">{error}</Text>}
                                <Button
                                    type="submit"
                                    colorScheme='blue'
                                    width="full"
                                    borderRadius={0}
                                >
                                    Send OTP
                                </Button>
                            </Stack>
                        </form>
                    </Box>
                    <Box>
                        Already have an account?{' '}
                        <Button variant="link" color="red" onClick={() => navigate('/')}>
                            Login
                        </Button>
                    </Box>
                </VStack>
            </Box>

            <VerifyOTP
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                email={email}
            />
        </Flex>
    );
};

export default ResetPassword;
