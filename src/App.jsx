import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GeneralHolder from "./Pages/LandingPage/GeneralHolder";
import JobDetails from "./Components/JobDetails";
import CreateAccount from "./Pages/Auth/CreateAccount";
import AboutPage from "./Pages/About/AboutPage";
import ContactPage from "./Pages/Contact/ContactPage";
import JobSeekerCreateAccount from "./Pages/Auth/JobSeekerCreateAccount";
import VerifyEmail from "./Pages/Auth/VerifyEmail";
import VerificationSucess from "./Pages/Auth/VerificationSucess";
import EmployerCreateAccount from "./Pages/Auth/EmployerCreateAccount";
import EmployerVerifyEmail from "./Pages/Auth/EmployerVerifyEmail";
import EmployerVerificationSuccess from "./Pages/Auth/EmployerVerificationSuccess";
import EmployerCAC from "./Pages/Auth/EmployerCAC";
import EmployerReview from "./Pages/Auth/EmployerReview";
import EmployerLogin from "./Pages/Auth/EmployerLogin";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<GeneralHolder />} />
          <Route path="/jobs/:jobId" element={<JobDetails />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/create-account/register"
            element={<JobSeekerCreateAccount />}
          />
          <Route path="/create-account/verify" element={<VerifyEmail />} />
          <Route
            path="/create-account/success"
            element={<VerificationSucess />}
          />
          <Route
            path="/create-account/employer"
            element={<EmployerCreateAccount />}
          />
          <Route
            path="/create-account/employer/verify"
            element={<EmployerVerifyEmail />}
          />
          <Route
            path="/create-account/employer/success"
            element={<EmployerVerificationSuccess />}
          />
          <Route path="/create-account/employer/cac" element={<EmployerCAC />} />
          <Route path="/create-account/employer/review" element={<EmployerReview />} />
          <Route path="/employer/login" element={<EmployerLogin />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
