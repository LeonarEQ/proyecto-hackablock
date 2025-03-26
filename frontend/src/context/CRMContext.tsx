import React, { useState, createContext, Dispatch, SetStateAction } from 'react';

export interface AuthState {
  token: string;
  auth: boolean;
}

type CRMContextType = [AuthState, Dispatch<SetStateAction<AuthState>>];

const CRMContext = createContext<CRMContextType | undefined>(undefined);

interface CRMProviderProps {
  children: React.ReactNode;
}

const CRMProvider: React.FC<CRMProviderProps> = ({ children }) => {
  const [auth, setAuth] = useState<AuthState>({
    token: '',
    auth: false,
  });

  return (
    <CRMContext.Provider value={[auth, setAuth]}>
      {children}
    </CRMContext.Provider>
  );
};

export { CRMContext, CRMProvider };
