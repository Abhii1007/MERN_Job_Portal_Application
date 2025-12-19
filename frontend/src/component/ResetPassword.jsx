import { useContext, useState } from "react";
import {
  Grid,
  TextField,
  Button,
  Typography,
  makeStyles,
  Paper,
} from "@material-ui/core";
import axios from "axios";
import { useParams, Redirect } from "react-router-dom";

import PasswordInput from "../lib/PasswordInput";
import { SetPopupContext } from "../App";

import apiList from "../lib/apiList";

const useStyles = makeStyles((theme) => ({
  body: {
    padding: "60px 60px",
  },
  inputBox: {
    width: "300px",
  },
  submitButton: {
    width: "300px",
  },
}));

const ResetPassword = (props) => {
  const classes = useStyles();
  const setPopup = useContext(SetPopupContext);

  const { token } = useParams();

  const [passwordDetails, setPasswordDetails] = useState({
    password: "",
    confirmPassword: "",
  });

  const [inputErrorHandler, setInputErrorHandler] = useState({
    password: {
      error: false,
      message: "",
    },
    confirmPassword: {
      error: false,
      message: "",
    },
  });

  const [reset, setReset] = useState(false);

  const handleInput = (key, value) => {
    setPasswordDetails({
      ...passwordDetails,
      [key]: value,
    });
  };

  const handleInputError = (key, status, message) => {
    setInputErrorHandler({
      ...inputErrorHandler,
      [key]: {
        error: status,
        message: message,
      },
    });
  };

  const handleReset = () => {
    const verified = !Object.keys(inputErrorHandler).some((obj) => {
      return inputErrorHandler[obj].error;
    });
    if (verified && passwordDetails.password === passwordDetails.confirmPassword) {
      axios
        .post(apiList.resetPassword, {
          token: token,
          password: passwordDetails.password,
        })
        .then((response) => {
          setPopup({
            open: true,
            severity: "success",
            message: "Password reset successful",
          });
          setReset(true);
        })
        .catch((err) => {
          setPopup({
            open: true,
            severity: "error",
            message: err.response.data.message,
          });
        });
    } else {
      setPopup({
        open: true,
        severity: "error",
        message: "Incorrect Input",
      });
    }
  };

  return reset ? (
    <Redirect to="/login" />
  ) : (
    <Paper elevation={3} className={classes.body}>
      <Grid container direction="column" spacing={4} alignItems="center">
        <Grid item>
          <Typography variant="h3" component="h2">
            Reset Password
          </Typography>
        </Grid>
        <Grid item>
          <PasswordInput
            label="New Password"
            value={passwordDetails.password}
            onChange={(event) => handleInput("password", event.target.value)}
            inputErrorHandler={inputErrorHandler}
            handleInputError={handleInputError}
            className={classes.inputBox}
          />
        </Grid>
        <Grid item>
          <PasswordInput
            label="Confirm Password"
            value={passwordDetails.confirmPassword}
            onChange={(event) => handleInput("confirmPassword", event.target.value)}
            inputErrorHandler={inputErrorHandler}
            handleInputError={handleInputError}
            className={classes.inputBox}
          />
        </Grid>
        <Grid item>
          <Button
            variant="contained"
            color="primary"
            onClick={() => handleReset()}
            className={classes.submitButton}
          >
            Reset Password
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default ResetPassword;
