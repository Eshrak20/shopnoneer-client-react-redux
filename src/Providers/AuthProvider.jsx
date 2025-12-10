import { createContext, useState, useMemo } from "react";
import { signOut } from "../../src/firebase/firebase.config";
import {
  useCreateUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
} from "../redux/api/authApi";

export const AuthContext = createContext(null);

// Save user + tokens
const storeUserData = (data) => {
  const accessToken = data?.data?.accessToken;
  const refreshToken = data?.data?.refreshToken;
  const user = data?.data?.user;

  if (!user) return;

  // store in session storage
  if (accessToken) sessionStorage.setItem("accessToken", accessToken);
  if (refreshToken) sessionStorage.setItem("refreshToken", refreshToken);

  sessionStorage.setItem("user", JSON.stringify(user));
};

// Clear all session data
const clearUserData = () => {
  sessionStorage.clear();
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) return JSON.parse(storedUser);
    return null;
  });

  const [createUserMutation, { isLoading: createLoading }] =
    useCreateUserMutation();
  const [loginUserMutation, { isLoading: loginLoading }] =
    useLoginUserMutation();
  const [logoutUserMutation, { isLoading: logoutLoading }] =
    useLogoutUserMutation();

  // SIGNUP FUNCTION
  const createUser = async (payload) => {
    try {
      const response = await createUserMutation(payload).unwrap(); // contains data: { user, tokens }
      storeUserData(response);
      setUser(response?.data?.user);
      return response;
    } catch (error) {
      throw error;
    }
  };

  // LOGIN FUNCTION
  const signIn = async (credentials) => {
    try {
      const response = await loginUserMutation(credentials).unwrap();
      storeUserData(response);
      setUser(response?.data?.user);
      return response;
    } catch (error) {
      throw error;
    }
  };

  // LOGOUT FUNCTION
  const logOut = async () => {
    try {
      await logoutUserMutation().unwrap();
      await signOut();
      clearUserData();
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const authInfo = useMemo(
    () => ({
      user,
      loading: createLoading || loginLoading || logoutLoading,
      createUser,
      signIn,
      logOut,
    }),
    [user, createLoading, loginLoading, logoutLoading]
  );

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
