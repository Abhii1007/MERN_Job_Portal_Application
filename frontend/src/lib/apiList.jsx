const server = 'https://mern-job-portal-application-1.onrender.com';

const apiList = {
  login: `${server}/auth/login`,
  signup: `${server}/auth/signup`,
  forgotPassword: `${server}/auth/forgot-password`,
  resetPassword: `${server}/auth/reset-password`,
  uploadResume: `${server}/upload/resume`,
  uploadProfileImage: `${server}/upload/profile`,
  uploadLogo: `${server}/upload/logo`,
  jobs: `${server}/api/jobs`,
  applications: `${server}/api/applications`,
  rating: `${server}/api/rating`,
  user: `${server}/api/user`,
  applicants: `${server}/api/applicants`,
};

export default apiList;
export { server };

