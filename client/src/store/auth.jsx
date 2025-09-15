/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  //function to stored the token in local storage
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState("");
  const [services, setServices] = useState([]);
  const [isAdmin, setIsAdmin] = useState("");
  const authorizationToken = `Bearer ${token}`;

  // ✅ fetch user details
  const userAuthentication = async () => {
    console.log("Current token:", token);
    try {
      const response = await fetch("http://localhost:8080/api/auth/user", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });
      if (response.ok) {
        const data = await response.json();
        console.log("Fetched user:", data.userData);
        setUser(data.userData);

        if (data.userData.isAdmin === true) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      }
    } catch (error) {
      console.log("user authentication error", error);
    }
  };

  // get service data
  const getServices = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/data/services", {
        method: "GET",
      });
      if (response.ok) {
        const data = await response.json();
        setServices(data.response);
      }
    } catch (error) {
      console.log("frontend services error: ", error);
    }
  };

  // ✅ run only on mount
  useEffect(() => {
    if (token) userAuthentication();
    getServices();
  }, [token]);

  // ✅ store token + fetch user instantly
  const storeTokenInLS = async (serverToken) => {
    localStorage.setItem("token", serverToken);
    setToken(serverToken); // 👈 update React state also
  };

  const isLoggedIn = !!token;
  console.log("logged in", isLoggedIn);

  // logout user functionaltiy
  const LogoutUser = () => {
    setToken("");
    setUser(""); // 👈 clear user when logout
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        storeTokenInLS,
        LogoutUser,
        user,
        services,
        isAdmin,
        authorizationToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);
  if (!authContextValue) {
    throw new Error("useAuth used outside of the Provider");
  }
  return authContextValue;
};
