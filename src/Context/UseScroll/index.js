// ScrollContext.js
import React, { createContext, useContext, useRef } from 'react';
import { useSharedValue } from 'react-native-reanimated';

const ScrollContext = createContext(null);

export const ScrollProvider = ({ children }) => {
    const scrollY = useSharedValue(0);
    return (
        <ScrollContext.Provider value={{ scrollY }}>
            {children}
        </ScrollContext.Provider>
    );
};

export const useScroll = () => useContext(ScrollContext);
