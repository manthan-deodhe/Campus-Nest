import React, {useState} from 'react'
import Login from './Login'
import SignUp from './SignUp'

const OwnerScreen = () => {
    const [screen, setScreen] = useState('login')


    const handleSignup = () => setScreen('signup');
    const handleLogin = () => setScreen('login');


    return (
        <>
            {screen === 'login' ? (
                <Login handleSwitchSignup={handleSignup} userType = 'Owner' />
            ) : (
                <SignUp handleSwitchLogin={handleLogin} userType = 'Owner' />
            )}
        </>
    );
};

export default OwnerScreen