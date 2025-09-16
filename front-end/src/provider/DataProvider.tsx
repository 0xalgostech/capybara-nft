import { createContext, useEffect, useState } from "react";

export const DataContext = createContext<any>({});

export const DataProvider = ({ children }: any) => {

    const store = {
        
    };

    return (
        <DataContext.Provider value={store}>
            {children}
        </DataContext.Provider>
    );
}