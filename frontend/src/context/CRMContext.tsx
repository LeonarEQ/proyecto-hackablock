import React, { useState, createContext, Dispatch, SetStateAction } from 'react';

export interface AuthState {
  token: string;
  auth: boolean;
}

export type CRMContextType = [
  AuthState,
  Dispatch<SetStateAction<AuthState>>
];

export const CRMContext = createContext<CRMContextType | undefined>(undefined);

interface CRMProviderProps {
  children: React.ReactNode;
}

export const CRMProvider: React.FC<CRMProviderProps> = ({ children }) => {
  const [auth, guardarAuth] = useState<AuthState>({
    token: '',
    auth: false,
  });

  return (
    <CRMContext.Provider value={[auth, guardarAuth]}>
      {children}
    </CRMContext.Provider>
  );
};
