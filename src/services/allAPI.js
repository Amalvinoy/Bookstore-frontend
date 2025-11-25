import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Register User API
export const registerUserAPI = async (reqBody) => {
  return await commonAPI('POST', `${serverURL}/api/registerUser`, reqBody, {});
};

// Login User API
export const loginUserAPI = async (reqBody) => {
  return await commonAPI(
    'POST',
    `${serverURL}/api/loginUser`,
    reqBody,
    { "Content-Type": "application/json" }
  );
};


// Google Login User API
export const GoogleloginUserAPI = async (reqBody) => {
  return await commonAPI('POST', `${serverURL}/api/google-login`, reqBody, {});
};

//Add Book API
export const AddBookAPI = async (reqBody) => {
  return await commonAPI('POST', `${serverURL}/api/addbook`, reqBody,reqHeader);
}
