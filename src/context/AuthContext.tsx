import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define types
type UserRole = 'admin' | 'student' | 'clubMember';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  clubId?: string; // Only for club members
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

// Create context with default values
const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: async () => false,
  logout: () => {},
});

// Sample user data for demonstration
const SAMPLE_USERS = {
  admin: {
    id: 'admin1',
    name: 'Admin User',
    email: 'admin@mlrit.edu',
    role: 'admin' as UserRole,
  },
  student: {
    id: 'student1',
    name: 'Student User',
    email: 'student@mlrit.edu',
    role: 'student' as UserRole,
  },
  camera: {
    id: 'club1',
    name: 'Camera Club Admin',
    email: 'camera@mlrit.edu',
    role: 'clubMember' as UserRole,
    clubId: 'camera',
  },
  scope: {
    id: 'club2',
    name: 'Scope Club Admin',
    email: 'scope@mlrit.edu',
    role: 'clubMember' as UserRole,
    clubId: 'scope',
  },
  squad: {
    id: 'club3',
    name: 'Squad Club Admin',
    email: 'squad@mlrit.edu',
    role: 'clubMember' as UserRole,
    clubId: 'squad',
  },
  ewb: {
    id: 'club4',
    name: 'EWB Club Admin',
    email: 'ewb@mlrit.edu',
    role: 'clubMember' as UserRole,
    clubId: 'ewb',
  },
  literary: {
    id: 'club5',
    name: 'Literary Club Admin',
    email: 'literary@mlrit.edu',
    role: 'clubMember' as UserRole,
    clubId: 'literary',
  },
  robotics: {
    id: 'club6',
    name: 'Robotics Club Admin',
    email: 'robotics@mlrit.edu',
    role: 'clubMember' as UserRole,
    clubId: 'robotics',
  },
  nss: {
    id: 'club7',
    name: 'NSS Club Admin',
    email: 'nss@mlrit.edu',
    role: 'clubMember' as UserRole,
    clubId: 'nss',
  },
};

// For demo purposes - in a real app, you'd use secure storage like httpOnly cookies
const storageKey = 'mlrit_auth_user';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize user state from localStorage if available
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem(storageKey);
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const isAuthenticated = !!user;

  // Login function
  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    // In a real app, you'd make an API call to verify credentials
    // For demo purposes, we'll simulate a successful login if the email matches the role
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    let loggedInUser: User | null = null;
    
    if (role === 'admin' && email.includes('admin')) {
      loggedInUser = SAMPLE_USERS.admin;
    } else if (role === 'student' && email.includes('student')) {
      loggedInUser = SAMPLE_USERS.student;
    } else if (role === 'clubMember') {
      // Check for club member emails
      if (email.includes('camera')) loggedInUser = SAMPLE_USERS.camera;
      else if (email.includes('scope')) loggedInUser = SAMPLE_USERS.scope;
      else if (email.includes('squad')) loggedInUser = SAMPLE_USERS.squad;
      else if (email.includes('ewb')) loggedInUser = SAMPLE_USERS.ewb;
      else if (email.includes('literary')) loggedInUser = SAMPLE_USERS.literary;
      else if (email.includes('robotics')) loggedInUser = SAMPLE_USERS.robotics;
      else if (email.includes('nss')) loggedInUser = SAMPLE_USERS.nss;
    }
    
    if (loggedInUser) {
      setUser(loggedInUser);
      // Store in localStorage for persistence
      localStorage.setItem(storageKey, JSON.stringify(loggedInUser));
      return true;
    }
    
    return false;
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem(storageKey);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for using auth context
export const useAuth = () => useContext(AuthContext);