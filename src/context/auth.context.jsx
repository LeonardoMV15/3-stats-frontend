import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const AuthContext = React.createContext();

function AuthWrapper(props) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [authError, setAuthError] =useState(null);


const storeToken = (token) => {

  localStorage.setItem("authToken", token)
}

const updateUser = (userUpdates) => {
  setUser((currentUser) =>
    currentUser ? { ...currentUser, ...userUpdates } : currentUser
  );
};


const authenticateUser = () => {

  const storedToken = localStorage.getItem("authToken")

  if (storedToken){
    axios
    .get(`${API_URL}/api/auth/verify`, {
      headers: {Authorization: `Bearer ${storedToken}`},
    })
    .then((response) => {

      const user = response.data;

      setIsLoggedIn(true)
      setIsLoading(false)
      setUser(user)
    })
    .catch((error) =>{

      if (error){
        setAuthError(error.response.data.message)
        return;
      }

      setIsLoggedIn(false)
      setIsLoading(false)
      setUser(null)
    })
 } else {
      // If the token is not available
      setIsLoggedIn(false);
      setIsLoading(false);
      setUser(null);
    }


  }

  const removeToken = () => {
    // logout
    localStorage.removeItem("authToken");
  };
  

  const logOutUser = () => {
    removeToken();
    authenticateUser();
  };


  useEffect(() => {
    // Run the function after the initial render,
    // after the components in the App render for the first time.
    authenticateUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        isLoading,
        user,
        updateUser,
        storeToken,
        authenticateUser,
        logOutUser,
        authError,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}

   export {
  AuthContext,
  AuthWrapper
}
