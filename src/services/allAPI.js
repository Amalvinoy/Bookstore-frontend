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
export const AddBookAPI = async (reqBody, reqHeader) => {
  return await commonAPI('POST', `${serverURL}/api/addbook`, reqBody,reqHeader);
}


// Add 'reqHeader' as an argument
export const getAllBooksAPI = async (searchKey, reqHeader) => {
   return await commonAPI("GET", `${serverURL}/api/getbooks?search=${searchKey}`, "", reqHeader);
}
//Get Home Books API
export const getHomeBooksAPI = async (reqBody,reqHeader) => {
  return await commonAPI('GET', `${serverURL}/api/gethomebooks`, reqBody, reqHeader);
}

//Get Book by ID API
export const getBookAPI = async (id, reqHeader) => {
  return await commonAPI('GET', `${serverURL}/api/getbook/${id}`, "", reqHeader);
}

//Get all books - admin API
export const getAllBooksAdminAPI = async (reqHeader) => {
  return await commonAPI('GET', `${serverURL}/api/admin/getbooksadmin`, "", reqHeader);
}

//Get all users - admin API
export const getAllUsersAdminAPI = async (reqHeader) => {
  return await commonAPI('GET', `${serverURL}/api/admin/getallusersadmin`, "", reqHeader);
}

//Post a job API
export const postJobAPI = async (reqBody, reqHeader) => {
  return await commonAPI('POST', `${serverURL}/api/admin/postjob`, reqBody, reqHeader);
}