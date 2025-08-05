import React, { createContext, useContext, useState } from 'react';

const SavedItemsContext = createContext();

export const SavedItemsProvider = ({ children }) => {
  const [savedItems, setSavedItems] = useState([]);

  const toggleSave = (item) => {
    setSavedItems((prev) =>
      prev.some(el => el.id === item.id)
        ? prev.filter(el => el.id !== item.id)
        : [...prev, item]
    );
  };

  const removeItem = (item) => {
    setSavedItems((prev) => prev.filter(el => el.id !== item.id));
  };

  return (
    <SavedItemsContext.Provider value={{ savedItems, toggleSave, removeItem }}>
      {children}
    </SavedItemsContext.Provider>
  );
};

export const useSavedItems = () => useContext(SavedItemsContext);
