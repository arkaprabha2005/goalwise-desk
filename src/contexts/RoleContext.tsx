import { createContext, useContext, useState, ReactNode } from "react";

type UserRole = "admin" | "manager" | "employee";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}

interface RoleContextType {
  user: User;
  setRole: (role: UserRole) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>({
    id: "1",
    name: "Demo User",
    email: "demo@gov.in",
    role: "employee",
    department: "Finance",
  });

  const setRole = (role: UserRole) => {
    setUser((prev) => ({ ...prev, role }));
  };

  return (
    <RoleContext.Provider value={{ user, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRole must be used within RoleProvider");
  }
  return context;
};
