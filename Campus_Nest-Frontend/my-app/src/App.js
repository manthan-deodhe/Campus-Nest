import React from 'react';
import { extendTheme } from '@chakra-ui/react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import MainScreen from './Components/MainScreen';
import Login from './Components/Login';
import SignUp from './Components/SignUp';
import Student from './Components/Student';
import StudentCommunications from './Components/StudentCommunications';
import StudentDashboard from './Components/StudentDashboard';
import StudentLikeProperties from './Components/StudentLikeProperties';
import StudentMyAccount from './Components/StudentMyAccount';
import Owner from './Components/Owner';
import OwnerDashboard from './Components/OwnerDashboard';
import OwnerMyAccount from './Components/OwnerMyAccount';
import OwnerCommunications from './Components/OwnerCommunications';
import AdminScreen from './Components/AdminScreen';
import Admin from './Components/Admin';
import AdminDashboard from './Components/AdminDashboard';
import AdminRequests from './Components/AdminRequests';
import AdminUserList from './Components/AdminUserList';
import AdminVerifiersList from './Components/AdminVerifiersList';
import AdminRewardVerifierRequest from './Components/AdminRewardVerifierRequest';
import AdminMyAccount from './Components/AdminMyAccount';

import ResetPassword from './Components/ResetPassword';
import VerifyOTP from './Components/VerifyOTP';
import ConfirmPassword from './Components/ConfirmPassword';

import { ChakraProvider } from '@chakra-ui/react';
import '@fontsource/poppins';
import '@fontsource/righteous';
import 'leaflet/dist/leaflet.css';
import Verifier from './Components/Verfier';
import VerifierDashboard from './Components/VerifierDashboard';
import VerifierMyAccount from './Components/VerifierMyAccount';
import VerifierHistory from './Components/VerifierHistory';

import ProtectedRoute from './ProtectedRoute';

const theme = extendTheme({
  fonts: {
    heading: 'Righteous',
    body: 'Poppins',
  },
});

function App() {
  return (
    <ChakraProvider theme={theme}>
      <Router>
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<MainScreen />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/adminLogin" element={<AdminScreen />} />
          <Route path="/resetPassword" element={<ResetPassword />} />
          <Route path="/verifyOTP" element={<VerifyOTP />} />
          <Route path="/confirmPassword" element={<ConfirmPassword />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute allowedRole="User" />}>

            <Route path="/student" element={<Student />}>
              <Route index element={<StudentDashboard />} />
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="myAccount" element={<StudentMyAccount />} />
              <Route path="communications" element={<StudentCommunications />} />
              <Route path="likedProperties" element={<StudentLikeProperties />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRole="Owner" />}>
            <Route path="/owner" element={<Owner />}>
              <Route index element={<OwnerDashboard />} />
              <Route path="dashboard" element={<OwnerDashboard />} />
              <Route path="myAccount" element={<OwnerMyAccount />} />
              <Route path="communications" element={<OwnerCommunications />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRole="Verifier" />}>
            <Route path="/verifier" element={<Verifier />}>
              <Route index element={<VerifierDashboard />} />
              <Route path="dashboard" element={<VerifierDashboard />} />
              <Route path="myAccount" element={<VerifierMyAccount />} />
              <Route path="history" element={<VerifierHistory />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRole="Admin" />}>
            <Route path="/admin" element={<Admin />}>
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />
         
         
         
              <Route path="myAccount" element={<AdminMyAccount />} />
              <Route path="requests" element={<AdminRequests />} />
              <Route path="userList" element={<AdminUserList />} />
              <Route path="verifiersList" element={<AdminVerifiersList />} />
              <Route path="rewardVerifierRequests" element={<AdminRewardVerifierRequest />} />
            </Route>
          </Route>

        </Routes>
      </Router>
    </ChakraProvider>
  );
}

export default App;
