import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AuthContext = createContext();


export function AuthProvider({ children }) {
  // =========================
  // CURRENT USER
  // =========================

  const [user, setUser] = useState(() => {
    const savedUser =
      localStorage.getItem("user");

    return savedUser
      ? JSON.parse(savedUser)
      : null;
  });


  // =========================
  // SAVE CURRENT USER
  // =========================

  useEffect(() => {
    if (user) {
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);


  // =========================
  // REGISTER
  // =========================

  const register = (
    name,
    email,
    password
  ) => {
    const savedUsers =
      localStorage.getItem("users");

    const users = savedUsers
      ? JSON.parse(savedUsers)
      : [];


    const existingUser = users.find(
      (item) => item.email === email
    );


    if (existingUser) {
      return {
        success: false,
        message:
          "An account with this email already exists.",
      };
    }


    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
    };


    const updatedUsers = [
      ...users,
      newUser,
    ];


    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );


    setUser(newUser);


    return {
      success: true,
      message:
        "Account created successfully!",
    };
  };


  // =========================
  // LOGIN
  // =========================

  const login = (
    email,
    password
  ) => {
    const savedUsers =
      localStorage.getItem("users");

    const users = savedUsers
      ? JSON.parse(savedUsers)
      : [];


    const foundUser = users.find(
      (item) =>
        item.email === email &&
        item.password === password
    );


    if (!foundUser) {
      return {
        success: false,
        message:
          "Invalid email or password.",
      };
    }


    setUser(foundUser);


    return {
      success: true,
      message:
        "Login successful!",
    };
  };


  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    setUser(null);
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  return useContext(AuthContext);
}