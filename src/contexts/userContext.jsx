import React, {
  createContext, useState, useContext,
} from 'react';

const UserContext = createContext(null);

function UserContextContainer({ children }) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  const login = (loggedUser) => {
    setUser(loggedUser);
    localStorage.setItem('user', JSON.stringify(loggedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = { user, login, logout };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

const useUserContext = () => useContext(UserContext);

export {
  UserContextContainer,
  useUserContext,
};
