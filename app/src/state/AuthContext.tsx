import {
  createContext,
  type ReactNode,
  useContext,
  useState,
} from "react";

type User = {
  name: string;
  email: string;
};

type StoredAccount = User & {
  password: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;

  login: (
    email: string,
    password: string,
    rememberMe: boolean
  ) => boolean;

  register: (
    name: string,
    email: string,
    password: string
  ) => boolean;

  logout: () => void;
};

const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);

const ACCOUNT_KEY = "patriotAccount";
const LOCAL_USER_KEY = "patriotCurrentUser";
const SESSION_USER_KEY = "patriotSessionUser";

function readCurrentUser(): User | null {
  try {
    const savedUser =
      localStorage.getItem(LOCAL_USER_KEY) ||
      sessionStorage.getItem(SESSION_USER_KEY);

    return savedUser
      ? (JSON.parse(savedUser) as User)
      : null;
  } catch {
    return null;
  }
}

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(
    readCurrentUser
  );

  function register(
    name: string,
    email: string,
    password: string
  ): boolean {
    const account: StoredAccount = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    localStorage.setItem(
      ACCOUNT_KEY,
      JSON.stringify(account)
    );

    return true;
  }

  function login(
    email: string,
    password: string,
    rememberMe: boolean
  ): boolean {
    const savedAccount =
      localStorage.getItem(ACCOUNT_KEY);

    if (!savedAccount) {
      return false;
    }

    try {
      const account = JSON.parse(
        savedAccount
      ) as StoredAccount;

      const matches =
        account.email ===
          email.trim().toLowerCase() &&
        account.password === password;

      if (!matches) {
        return false;
      }

      const currentUser: User = {
        name: account.name,
        email: account.email,
      };

      localStorage.removeItem(LOCAL_USER_KEY);
      sessionStorage.removeItem(SESSION_USER_KEY);

      if (rememberMe) {
        localStorage.setItem(
          LOCAL_USER_KEY,
          JSON.stringify(currentUser)
        );
      } else {
        sessionStorage.setItem(
          SESSION_USER_KEY,
          JSON.stringify(currentUser)
        );
      }

      setUser(currentUser);

      return true;
    } catch {
      return false;
    }
  }

  function logout() {
    localStorage.removeItem(LOCAL_USER_KEY);
    sessionStorage.removeItem(SESSION_USER_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
}