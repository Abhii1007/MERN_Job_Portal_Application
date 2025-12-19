import { useState, useEffect, useContext, useRef } from "react";
import {
  Button,
  Chip,
  Grid,
  makeStyles,
  Paper,
  TextField,
  Typography,
  Modal,
} from "@material-ui/core";
import Rating from "@material-ui/lab/Rating";
import axios from "axios";
import { useParams, useHistory } from "react-router-dom";

import { SetPopupContext } from "../App";
import apiList from "../lib/apiList";
import { userType } from "../lib/isAuth";

const useStyles = makeStyles((theme) => ({
  body: {
    height: "inherit",
  },
  popupDialog: {
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  jobDetails: {
    padding: "30px",
    margin: "20px 0",
    boxSizing: "border-box",
    width: "100%",
  },
}));

const JobDetails = (props) => {
  const classes = useStyles();
  const { jobId } = useParams();
  const history = useHistory();
  const setPopup = useContext(SetPopupContext);
  const mounted = useRef(true);

  const [job, setJob] = useState(null);
  const [open, setOpen] = useState(false);
  const [sop, setSop] = useState("");

  useEffect(() => {
    getJobDetails();
    return () => {
      mounted.current = false;
    };
  }, []);

  const getJobDetails = () => {
    axios
      .get(`${apiList.jobs}/${jobId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        if (mounted.current) {
          setJob(response.data);
        }
      })
      .catch((err) => {
        console.log(err.response);
        if (mounted.current) {
          setPopup({
            open: true,
            severity: "error",
            message: err.response?.data?.message || "Error fetching job details",
          });
        }
      });
  };

  const handleClose = () => {
    setOpen(false);
    setSop("");
  };

  const handleApply = () => {
    axios
      .post(
        `${apiList.jobs}/${jobId}/applications`,
        {
          sop: sop,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      )
      .then((response) => {
        if (mounted.current) {
          setPopup({
            open: true,
            severity: "success",
            message: response.data.message,
          });
          handleClose();
          history.push("/home");
        }
      })
      .catch((err) => {
        console.log(err.response);
        if (mounted.current) {
          setPopup({
            open: true,
            severity: "error",
            message: err.response?.data?.message || "Error applying for job",
          });
          handleClose();
        }
      });
  };

  if (!job) {
    return (
      <Grid
        container
        item
        direction="column"
        alignItems="center"
        style={{ padding: "30px", minHeight: "93vh" }}
      >
        <Typography variant="h5">Loading...</Typography>
      </Grid>
    );
  }

  const deadline = new Date(job.deadline).toLocaleDateString();
  const postedOn = new Date(job.dateOfPosting).toLocaleDateString();

  return (
    <>
      <Grid
        container
        item
        direction="column"
        alignItems="center"
        style={{ padding: "30px", minHeight: "93vh" }}
      >
        <Grid item xs style={{ width: "100%", maxWidth: "1200px" }}>
          <Paper className={classes.jobDetails} elevation={3}>
            <Grid container>
              <Grid item xs={12} md={3}>
                {job.logo && (
                  <img
                    src={`${import.meta.env.VITE_SERVER_URL || "https://mern-job-portal-application-1.onrender.com"}${job.logo}`}
                    alt="Company Logo"
                    style={{ width: "100%", height: "auto", maxHeight: "200px", objectFit: "contain" }}
                  />
                )}
              </Grid>
              <Grid container item xs={12} md={9} spacing={2} direction="column">
                <Grid item>
                  <Typography variant="h4">{job.title}</Typography>
                </Grid>
                <Grid item>
                  <Typography variant="h6">{job.recruiter ? job.recruiter.name : "Unknown Recruiter"}</Typography>
                </Grid>
                <Grid item>
                  <Rating value={job.rating !== -1 ? job.rating : null} readOnly />
                </Grid>
                <Grid item>
                  <Typography variant="body1">
                    <strong>Role:</strong> {job.jobType}
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="body1">
                    <strong>Salary:</strong> &#8377; {job.salary} per month
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="body1">
                    <strong>Duration:</strong>{" "}
                    {job.duration !== 0 ? `${job.duration} month` : `Flexible`}
                  </Typography>
                </Grid>
                {job.experience && (
                  <Grid item>
                    <Typography variant="body1">
                      <strong>Required Experience:</strong> {job.experience}
                    </Typography>
                  </Grid>
                )}
                <Grid item>
                  <Typography variant="body1">
                    <strong>Posted On:</strong> {postedOn}
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="body1">
                    <strong>Application Deadline:</strong> {deadline}
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="body1">
                    <strong>Number of Positions:</strong> {job.maxPositions}
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="body1">
                    <strong>Remaining Positions:</strong>{" "}
                    {job.maxPositions - job.acceptedCandidates}
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="body1">
                    <strong>Skills Required:</strong>
                  </Typography>
                  <div style={{ marginTop: "10px" }}>
                    {job.skillsets.map((skill, index) => (
                      <Chip key={index} label={skill} style={{ marginRight: "5px", marginBottom: "5px" }} />
                    ))}
                  </div>
                </Grid>
                {job.description && (
                  <Grid item>
                    <Typography variant="body1">
                      <strong>Job Description:</strong>
                    </Typography>
                    <Typography variant="body2" style={{ marginTop: "10px" }}>
                      {job.description}
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Grid>
            <Grid container justify="center" style={{ marginTop: "30px" }}>
              <Grid item>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={() => setOpen(true)}
                  disabled={userType() === "recruiter"}
                >
                  Apply for this Job
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
      <Modal open={open} onClose={handleClose} className={classes.popupDialog}>
        <Paper
          style={{
            padding: "20px",
            outline: "none",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            minWidth: "50%",
            alignItems: "center",
          }}
        >
          <Typography variant="h5" style={{ marginBottom: "20px" }}>
            Apply for {job.title}
          </Typography>
          <TextField
            label="Write SOP (upto 250 words)"
            multiline
            rows={8}
            style={{ width: "100%", marginBottom: "30px" }}
            variant="outlined"
            value={sop}
            onChange={(event) => {
              if (
                event.target.value.split(" ").filter(function (n) {
                  return n != "";
                }).length <= 250
              ) {
                setSop(event.target.value);
              }
            }}
          />
          <Grid container justify="center" spacing={3}>
            <Grid item>
              <Button
                variant="contained"
                color="primary"
                style={{ padding: "10px 50px" }}
                onClick={() => handleApply()}
              >
                Submit Application
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                style={{ padding: "10px 50px" }}
                onClick={() => handleClose()}
              >
                Cancel
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Modal>
    </>
  );
};

export default JobDetails;
