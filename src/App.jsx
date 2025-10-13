import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PrivateRoute from './auth/PrivateRoutes';
import Layout from './Components/Layout';
import Login from './pages/Login';
import './App.css'
import Dashboard from './pages/Dashboard';
import CoursesUploads from './Components/SuperAdminComponents/CoursesUploads/CoursesUploads';
import StudentsUploads from './Components/SuperAdminComponents/StudentsUploads/StudentsUploads';
import BusinessUpdates from './Components/SuperAdminComponents/BussinessUpdates/BussinessUpdates';
import AllAgentsDetail from './Components/SuperAdminComponents/CoursesUploads/AllAgentsDetail';
import AddNewLectureForm from './Components/SuperAdminComponents/CoursesUploads/AddNewLectureForm';
import MyProfile from './pages/MyProfile/MyProfile';
import NewEntryForm from './Components/Forms/NewEntryForm';
import PendingCasesTable from './Components/Tables/PendingCasesTable';
import NewCasesTable from './Components/Tables/NewCasesTable';
import SolvedCases from './Components/Tables/SolvedCases';
import RejectedCases from './Components/Tables/RejectedCases';
import AllStudentsTable from './Components/Tables/AllStudentsTable';
import BlogCategory from './pages/Bloging/BlogCategory';
import AddNewBlog from './pages/Bloging/AddNewBlog';
import MarketingUpdates from './pages/MarketingUpdates/MarketingUpdates';
import MarketingTeam from './pages/MarketingTeam/MarketingTeam';
import  AddNewStaff  from './pages/MarketingTeam/AddNewStaff';
import OperationTeam from './pages/OperationTeam/OperationTeam';
import OperationTeamAddNewStaff from './pages/OperationTeam/OperationTeamAddNewStaff';
import MediaTeamAddNewStaff from './pages/MediaTeam/MediaTeamAddStaff';
import MediaTeam from './pages/MediaTeam/MediaTeam';
import Level2Team from './pages/Level2Team/Level2Team';
import Level2TeamAddNewStaff from './pages/Level2Team/Level2TeamAddNewStaff';
import Payments from './pages/Payments/Payments';
import AdminSupport from './pages/AdminSupport/AdminSupport';
import {TeacherSupport}  from './pages/TeacherSupport/TeacherSupport';
import { StundentSupport } from './pages/StudentSupport/StudentSupport';
import SocialMediaLinks from './pages/SocialMediaLinks/SocialMediaLinks';
import ForgetPassword from './pages/authenticationPages/ForgotPasswordPage';
import ResetPassword from './pages/authenticationPages/ResetPassword';
import RegisterPage from './auth/RegisterPage';
import OtpVerification from './pages/authenticationPages/OTPVerification';
import AllTutorsListing from './pages/AllTutors/AllTutorsListing';
import AddNewTutor from './pages/AllTutors/AddNewTutor';
import ContactWithUs from './pages/ContactWithUs/ContactWithUs';
function App() {
  return (
      <BrowserRouter>
        <Routes>
          {/* Public route */}
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/forgot-password" element={<ForgetPassword />} />
          <Route path="/auth/reset-password" element={<ResetPassword />} />
           <Route path="/auth/otp-verify" element={<OtpVerification />} />
          <Route path="/auth/register" element={<RegisterPage />} />
          {/* Protected/layout routes */}
          <Route element={<PrivateRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/courses-uploads" element={<CoursesUploads />} />
              <Route path="/students-uploads" element={<StudentsUploads />} />
              <Route path="/business-updates" element={<BusinessUpdates />} />
              <Route path="/all-agents-detail" element={<AllAgentsDetail />} />
              <Route path="/blogging" element={<BlogCategory />} />
              <Route path="/blogging/add-new-blog" element={<AddNewBlog />} />
              <Route path="/marketing-updates" element={<MarketingUpdates />} />
              <Route path="/marketing-team" element={<MarketingTeam />} />
              <Route path="/marketing-team/add-staff" element={<AddNewStaff />} />
              <Route path="/operation-team" element={<OperationTeam />} />
              <Route path="/operation-team/add-staff" element={<OperationTeamAddNewStaff/>} />
              <Route path="/media-team" element={<MediaTeam />} />
              <Route path="/media-team/add-staff" element={<MediaTeamAddNewStaff/>} />
              <Route path="/level-2-team" element={<Level2Team />} />
              <Route path="/level-2-team/add-staff" element={<Level2TeamAddNewStaff/>} />
              <Route path="/payments" element={<Payments/>} />
              <Route path="/admin-support" element={<AdminSupport/>} />
              <Route path="/admin-support/teacher" element={<TeacherSupport/>} />
              <Route path="/admin-support/student" element={<StundentSupport/>} />
              <Route path="/social-media-links" element={<SocialMediaLinks/>} />
              <Route path="/all-tutors" element={<AllTutorsListing/>} />
              <Route path="/all-tutors/add-new-tutors" element={<AddNewTutor/>} />
              <Route path="/students-uploads/add-new-lecture" element={<AddNewLectureForm />} />
              <Route path="/bussiness-uploads/add-new-entry" element={<NewEntryForm />} />
              <Route path="/bussiness-uploads/new-cases" element={<NewCasesTable />} />
              <Route path="/bussiness-uploads/pending-cases" element={<PendingCasesTable />} />
              <Route path="/bussiness-uploads/solved-cases" element={<SolvedCases />} />
              <Route path="/bussiness-uploads/rejected-cases" element={<RejectedCases />} />
              <Route path="/bussiness-uploads/all-students" element={<AllStudentsTable />} />
              <Route path="/contact-with-us" element={<ContactWithUs />} />

              <Route path="/my-profile" element={<MyProfile />} />
            </Route>
          </Route>  
        </Routes>
      </BrowserRouter>
  );
}

export default App;
