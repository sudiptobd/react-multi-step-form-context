import { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
    const [data, setData] = useState({
        firstname: "",
        lastname: "",
        profession: "",
        street: "",
        city: "",
        zip: "",
        state: "",
        creditcard: "",
        cardType: ""
    });

    return (
        <AppContext.Provider value={{ data, setData }}>
            {children}
        </AppContext.Provider>
    );
}
