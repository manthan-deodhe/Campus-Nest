import React, {useState} from 'react'
import Login from './Login'
import SignUp from './SignUp'

const UserScreen = () => {
    const [screen, setScreen] = useState('login')


    const handleSignup = () => setScreen('signup');
    const handleLogin = () => setScreen('login');


    return (
        <>
            {screen === 'login' ? (
                <Login handleSwitchSignup={handleSignup} userType = 'User' />
            ) : (
                <SignUp handleSwitchLogin={handleLogin} userType = 'User' />
            )}
        </>
    );
};

export default UserScreen