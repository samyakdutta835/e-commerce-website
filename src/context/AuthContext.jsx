import { createContext, useContext, useEffect, useState } from "react";
import { readStorage, removeStorage, writeStorage } from "../utils/storage";
<<<<<<< HEAD
import { normaliseEmail } from "../utils/account";
=======
>>>>>>> 2e5b1888adb498a632a985af6b8a4f4127839334

const AuthContext = createContext(null);

function getSafeUser(user) {
  if (!user || typeof user !== "object") return null;
  const safeUser = { ...user };
  delete safeUser.password;
  delete safeUser.passwordHash;
  delete safeUser.salt;
  return safeUser;
}

function createSalt() {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error("Secure random generation is unavailable. Run the app on localhost or HTTPS.");
  }
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure password hashing is unavailable. Run the app on localhost or HTTPS.");
  }

  const encoder = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await globalThis.crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: encoder.encode(salt), iterations: 120000, hash: "SHA-256" },
    key,
    256,
  );
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getSafeUser(readStorage("user", null)));

  useEffect(() => {
    if (user) writeStorage("user", user);
    else removeStorage("user");
  }, [user]);

  const register = async (name, email, password) => {
    const users = readStorage("users", []);
    const cleanEmail = normaliseEmail(email);

    if (!Array.isArray(users)) {
      return { success: false, message: "Saved account data could not be read. Please clear the demo account data and try again." };
    }
    if (users.some((item) => item && typeof item.email === "string" && normaliseEmail(item.email) === cleanEmail)) {
      return { success: false, message: "An account with this email already exists." };
    }

    try {
      const salt = createSalt();
      const passwordHash = await hashPassword(password, salt);
      const newUser = { id: globalThis.crypto.randomUUID?.() || String(Date.now()), name: name.trim(), email: cleanEmail, passwordHash, salt };
      if (!writeStorage("users", [...users, newUser])) {
        return { success: false, message: "Unable to save this demo account in browser storage." };
      }
      const safeUser = getSafeUser(newUser);
      setUser(safeUser);
      return { success: true, message: "Account created successfully!" };
    } catch (error) {
      return { success: false, message: error.message || "Unable to create your account." };
    }
  };

  const login = async (email, password) => {
    const users = readStorage("users", []);
    const cleanEmail = normaliseEmail(email);
    if (!Array.isArray(users)) return { success: false, message: "Saved account data could not be read." };

    const index = users.findIndex((item) => item && typeof item.email === "string" && normaliseEmail(item.email) === cleanEmail);
    if (index < 0) return { success: false, message: "Invalid email or password." };

    const foundUser = users[index];
    try {
      let valid = false;
      if (foundUser.passwordHash && foundUser.salt) {
        valid = (await hashPassword(password, foundUser.salt)) === foundUser.passwordHash;
      } else if (typeof foundUser.password === "string") {
        // One-time migration for accounts created by the earlier demo version.
        valid = foundUser.password === password;
        if (valid) {
          const salt = createSalt();
          const passwordHash = await hashPassword(password, salt);
          users[index] = { id: foundUser.id || String(Date.now()), name: foundUser.name, email: cleanEmail, passwordHash, salt };
          writeStorage("users", users);
        }
      }

      if (!valid) return { success: false, message: "Invalid email or password." };
      const safeUser = getSafeUser(users[index]);
      setUser(safeUser);
      return { success: true, message: "Login successful!" };
    } catch (error) {
      return { success: false, message: error.message || "Unable to sign in." };
    }
  };

  const logout = () => setUser(null);
  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
