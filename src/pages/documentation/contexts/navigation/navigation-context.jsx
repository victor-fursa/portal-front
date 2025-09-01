import { createContext } from 'react';

export const NavigationContext = createContext({
    activeOptionId: '',
    setActiveOptionId: () => {},
});
