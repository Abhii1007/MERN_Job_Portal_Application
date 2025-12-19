import { useState, useEffect } from "react";
import { Grid, Typography, Card, CardContent, Button } from "@material-ui/core";
import { Container, Row, Col } from "react-bootstrap";
import axios from "axios";
import isAuth, { userType } from "../lib/isAuth";

const Welcome = (props) => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    if (isAuth()) {
      if (userType() === "recruiter") {
        // Fetch recruiter's jobs
        axios.get("https://mern-job-portal-application-1.onrender.com/api/jobs", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }).then((res) => {
          setJobs(res.data);
        }).catch((err) => {
          console.log(err);
        });
      } else {
        // Fetch applicant's applications
        axios.get("https://mern-job-portal-application-1.onrender.com/api/applications", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }).then((res) => {
          setApplications(res.data);
        }).catch((err) => {
          console.log(err);
        });
      }
    }
  }, []);

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Typography variant="h2" className="text-center mb-4">
            Welcome to Job Portal
          </Typography>
          {isAuth() ? (
            userType() === "recruiter" ? (
              <div>
                <Typography variant="h4" className="mb-3">
                  Your Jobs
                </Typography>
                {jobs.map((job) => (
                  <Card key={job._id} className="mb-3">
                    <CardContent>
                      <Typography variant="h6">{job.title}</Typography>
                      <Typography variant="body2">{job.description}</Typography>
                      <Button variant="contained" color="primary" className="mt-2">
                        View Applications
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div>
                <Typography variant="h4" className="mb-3">
                  Your Applications
                </Typography>
                {applications.map((app) => (
                  <Card key={app._id} className="mb-3">
                    <CardContent>
                      <Typography variant="h6">{app.job.title}</Typography>
                      <Typography variant="body2">Status: {app.status}</Typography>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )
          ) : (
            <Typography variant="h5" className="text-center">
              Please login to view your dashboard.
            </Typography>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export const ErrorPage = (props) => {
  return (
    <Grid
      container
      item
      direction="column"
      alignItems="center"
      justify="center"
      style={{ padding: "30px", minHeight: "93vh" }}
    >
      <Grid item>
        <Typography variant="h2">Error 404</Typography>
      </Grid>
    </Grid>
  );
};

export default Welcome;
