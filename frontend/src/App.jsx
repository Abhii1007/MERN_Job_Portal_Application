import React, { createContext, useState } from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";

import Navbar from "./component/Navbar";
import Login from "./component/Login";
import Logout from "./component/Logout";
import Signup from "./component/Signup";
import Home from "./component/Home";
import Applications from "./component/Applications";
import Profile from "./component/Profile";
import CreateJobs from "./component/recruiter/CreateJobs";
import MyJobs from "./component/recruiter/MyJobs";
import JobApplications from "./component/recruiter/JobApplications";
import AcceptedApplicants from "./component/recruiter/AcceptedApplicants";
import RecruiterProfile from "./component/recruiter/Profile";
import MessagePopup from "./lib/MessagePopup";
import isAuth, { userType } from "./lib/isAuth";

import Welcome, { ErrorPage } from "./component/Welcome";
import Footer from "./component/Footer";
import JobDetails from "./component/JobDetails";
import ForgotPassword from "./component/ForgotPassword";
import ResetPassword from "./component/ResetPassword";

export const SetPopupContext = createContext();

function App() {
    const [popup, setPopup] = useState({
        open: false,
        severity: "",
        message: "",
    });

    return (
        <BrowserRouter>
            <SetPopupContext.Provider value={setPopup}>
                <div className="d-flex flex-column min-vh-100">
                    <Navbar />
                    <main className="flex-grow-1">
                        <Switch>
                            <Route exact path="/">
                                <Welcome />
                            </Route>
                            <Route exact path="/login">
                                <Login />
                            </Route>
                            <Route exact path="/signup">
                                <Signup />
                            </Route>
                            <Route exact path="/forgot-password">
                                <ForgotPassword />
                            </Route>
                            <Route exact path="/reset-password/:token">
                                <ResetPassword />
                            </Route>
                            <Route exact path="/logout">
                                <Logout />
                            </Route>
                            <Route exact path="/home">
                                <Home />
                            </Route>
                            <Route exact path="/job/:jobId">
                                <JobDetails />
                            </Route>
                            <Route exact path="/applications">
                                <Applications />
                            </Route>
                            <Route exact path="/profile">
                                <Profile />
                            </Route>
                            <Route exact path="/addjob">
                                <CreateJobs />
                            </Route>
                            <Route exact path="/myjobs">
                                <MyJobs />
                            </Route>
                            <Route exact path="/job/applications/:jobId">
                                <JobApplications />
                            </Route>
                            <Route exact path="/employees">
                                <AcceptedApplicants />
                            </Route>
                            <Route exact path="/recruiter/profile">
                                <RecruiterProfile />
                            </Route>
                            <Route>
                                <ErrorPage />
                            </Route>
                        </Switch>
                    </main>
                    <Footer />
                    <MessagePopup
                        open={popup.open}
                        setOpen={(status) =>
                            setPopup({
                                ...popup,
                                open: status,
                            })
                        }
                        severity={popup.severity}
                        message={popup.message}
                    />
                </div>
            </SetPopupContext.Provider>
        </BrowserRouter>
    );
}

export default App;
