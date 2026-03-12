import React, { createContext, useReducer } from 'react';
import { emergencyReducer, initialState } from './emergencyReducer';

export const EmergencyContext = createContext();

const EmergencyProvider = ({ children }) => {
    const [state, dispatch] = useReducer(emergencyReducer, initialState)
    return (
        <EmergencyContext.Provider value={{ state, dispatch }}>
            {children}
        </EmergencyContext.Provider>
    )
}

export default EmergencyProvider
