import React from "react";
import Header from "../../Components/Header";
import LandingPage from "../../Components/LandingPage";
import AuthSideBar from "../../Components/AuthSideBar";
import Footer from "../../Components/Footer";
import HeroSection from "../../Components/HeroSection";
import BrowseJobs from "../../Components/BrowseJobs";
import Explore from "../../Components/Explore"
import ApplicationSteps from "../../Components/ApplicationSteps";
import AboutUs from "../../Components/AboutUs";
import GoodToKnow from "../../Components/GoodToKnow";

const GeneralHolder = () => {
  return (
    <>
      <Header />
      <LandingPage />
      <BrowseJobs />
      <Explore />
      <ApplicationSteps />
      <AboutUs />
      <GoodToKnow />
      {/* <HeroSection /> */}
      {/* <AuthSideBar /> */}
      <Footer />
    </>
  );
};

export default GeneralHolder;
