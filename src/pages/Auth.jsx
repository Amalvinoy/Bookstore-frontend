import React, { useState } from "react";
import { FiUser, FiUserCheck } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { registerUserAPI, loginUserAPI } from "../services/allAPI.js";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {jwtDecode}  from "jwt-decode";
import { GoogleLogin } from '@react-oauth/google';
import { GoogleloginUserAPI } from "../services/allAPI.js";


function Auth({ register }) {
  const navigate = useNavigate();

  // State to hold user data
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });

  // ✅ Register Function
  const handleRegister = async () => {
    if (!userData.username || !userData.email || !userData.password) {
      toast.warning("⚠️ Please fill all fields!");
      return;
    }

    try {
      const response = await registerUserAPI(userData);
      console.log("Register Response:", response);

      if (response.status === 201) {
        toast.success("🎉 Registration Successful!", {
          transition: Bounce,
        });

        // Clear form after success
        setUserData({ username: "", email: "", password: "" });

        // Redirect to login after 3 seconds
        setTimeout(() => navigate("/"), 3000);
      } else {
        toast.error("❌ Registration Failed! Please try again.", {
          transition: Bounce,
        });
      }
    } catch (err) {
      console.error("Registration Error:", err);
      toast.error("🚫 Something went wrong during registration!", {
        transition: Bounce,
      });
    }
  };

  // ✅ Login Function
 const handleLogin = async () => {
  if (!userData.email || !userData.password) {
    toast.warning("⚠️ Please enter both email and password!");
    return;
  }

  try {
    const response = await loginUserAPI(userData);
    console.log("Login Response:", response);

    // Validate success
    if (response.status !== 200) {
      toast.error("❌ Invalid credentials!", { transition: Bounce });
      return;
    }

    console.log("WRITING TO SESSION STORAGE", response.data);

    // Store session
    sessionStorage.setItem(
      "userdetails",
      JSON.stringify(response.data.user)
    );
    sessionStorage.setItem("token", response.data.token);

    toast.success("✅ Login Successful!", { transition: Bounce });

    const role = response.data.user.role;

    // Navigate based on role
    if (role === "BookstoreAdmin") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  } catch (err) {
    console.error("Login Error:", err);
    toast.error("🚫 Login failed. Please try again!", {
      transition: Bounce,
    });
  }
};



  const handleGoogleLogin = async (credentialResponse) => {
  try {
    console.log("Google Login Clicked", credentialResponse);

    // ✅ Decode Google credential token
    const decoded = jwtDecode(credentialResponse.credential);
    console.log("Decoded Google User:", decoded);

    //  Send user data to your backend for registration/login
    const response = await GoogleloginUserAPI({
      email: decoded.email,
      username: decoded.name,     // fixed duplicate key
      password: "googleAuthUser", // optional dummy password for backend
      profile: decoded.picture
    });

    console.log("Google Login Response:", response);

    //  Handle successful login
    if (response.status === 200) {
      sessionStorage.setItem("userdetails", JSON.stringify(response.data.user)); // ✅ must stringify
      sessionStorage.setItem("token", response.data.token); // Store token in sessionStorage
      toast.success(" Google Login Successful!", { transition: Bounce });
      setTimeout(() => navigate("/"), 3000);
    } else {
      toast.error(" Google Login Failed!", { transition: Bounce });
    }
  } catch (error) {
    console.error("Google Login Error:", error);
    toast.error(" Error during Google login!", { transition: Bounce });
  }
};

  return (
    <div className="relative w-full h-screen">
      {/* Background */}
      <img
        src="https://cdn.pixabay.com/photo/2014/01/23/21/37/yellow-250780_1280.jpg"
        alt="Background"
        className="w-full h-screen object-cover"
      />

      {/* Main Container */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
        <div className="flex flex-col items-center justify-center w-3/4 bg-yellow-100 p-6 rounded-lg shadow-lg">
          <h1 className="font2 text-3xl font-bold text-center mb-6 text-black">
            {register ? (
              <FiUser className="ms-10 inline-block" />
            ) : (
              <FiUserCheck className="ms-7 inline-block" />
            )}{" "}
            {register ? "Register" : "Login"}
          </h1>

          <div className="flex w-full gap-4">
            {/* Left Side Image */}
            <div className="w-1/2 p-4 text-center">
              <img
                src="https://cdn.pixabay.com/photo/2023/06/04/18/24/a-book-8040524_1280.jpg"
                alt="Book"
                className="rounded-md shadow-md"
              />
            </div>

            {/* Right Side Form */}
            <div className="w-1/2 p-4 text-center">
              <form
                className="flex max-w-md flex-col gap-4 bg-yellow-100 p-6 rounded-lg"
                onSubmit={(e) => e.preventDefault()}
              >
                {register && (
                  <input
                    value={userData.username}
                    onChange={(e) =>
                      setUserData({ ...userData, username: e.target.value })
                    }
                    type="text"
                    placeholder="User Name"
                    className="border p-2 rounded"
                  />
                )}

                <input
                  value={userData.email}
                  onChange={(e) =>
                    setUserData({ ...userData, email: e.target.value })
                  }
                  type="email"
                  placeholder="Email"
                  className="border p-2 rounded"
                />

                <input
                  value={userData.password}
                  onChange={(e) =>
                    setUserData({ ...userData, password: e.target.value })
                  }
                  type="password"
                  placeholder="Password"
                  className="border p-2 rounded"
                />

                <button
                  onClick={register ? handleRegister : handleLogin}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  type="button"
                >
                  {register ? "Sign Up" : "Sign In"}
                </button>
                <div>
                  <GoogleLogin onClick={() => handleGoogleLogin(credentialResponse)}
                    onSuccess={credentialResponse => {
                      console.log(credentialResponse);
                      handleGoogleLogin(credentialResponse);
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />
                </div>
              </form>

              {/* Auth Toggle Links */}
              {register ? (
                <p className="mt-3">
                  Already a user?{" "}
                  <a href="/login" className="text-blue-800 font-semibold">
                    Login
                  </a>
                </p>
              ) : (
                <p className="mt-3">
                  New user?{" "}
                  <a href="/register" className="text-blue-800 font-semibold">
                    Register
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </div>
  );
}

export default Auth;
