import React, {useCallback} from 'react';
import {useTheme} from "@pages/documentation/contexts/theme-provider.jsx";
import {ThemeEnum} from "@pages/documentation/constants/common.js";

export const ThemeSwitcher = ({children}) => {
    const { theme, setTheme } = useTheme();

    const onThemeSwitch = useCallback(() => {
        setTheme(theme === ThemeEnum.Dark ? ThemeEnum.Light : ThemeEnum.Dark);
    }, [theme, setTheme]);

    return (
        <button
            type="button"
            className="cursor-pointer w-6 min-w-6 h-6"
            title="Toggle theme"
            aria-label="Toggle theme"
            onClick={onThemeSwitch}
        >
            {children}
        </button>
    );
};
