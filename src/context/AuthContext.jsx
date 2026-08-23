import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user when application starts
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Register
  const register = (name, email, password) => {
    const newUser = {
      name,
      email,
      password,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(newUser)
    );

    setUser(newUser);

    return true;
  };

  // Login
  const login = (email, password) => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      return {
        success: false,
        message: "No account found. Please register first.",
      };
    }

    const existingUser = JSON.parse(savedUser);

    if (
      existingUser.email === email &&
      existingUser.password === password
    ) {
      setUser(existingUser);

      return {
        success: true,
      };
    }

    return {
      success: false,
      message: "Invalid email or password.",
    };
  };

  // Logout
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