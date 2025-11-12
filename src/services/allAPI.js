import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Register User API
export const registerUserAPI = async (reqBody) => {
  return await commonAPI('POST', `${serverURL}/api/registerUser`, reqBody, {});
};

// Login User API
export const loginUserAPI = async (reqBody) => {
  return await commonAPI('POST', `${serverURL}/api/loginUser`, reqBody, {});
};
