import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {ThemeEnum} from "@pages/documentation/constants/common.js";

const STORAGE_KEY = 'theme';
const ThemeContext = createContext(null);

function systemPrefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyTheme(theme) {
    const root = document.documentElement;
    const isDark = theme === ThemeEnum.System ? systemPrefersDark() : theme === ThemeEnum.Dark;
    root.classList.toggle('dark', isDark);              // Tailwind dark: works off this
    root.setAttribute('data-theme', isDark ? 'dark' : 'light'); // optional
}

export function ThemeProvider({children}) {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem(STORAGE_KEY) || ThemeEnum.System;
    });

    useEffect(() => {
        applyTheme(theme);
        localStorage.setItem(STORAGE_KEY, theme);
    }, [theme]);

    // Keep in sync with system while on "system"
    useEffect(() => {
        if (theme !== ThemeEnum.System) return;
        const mql = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = () => applyTheme(ThemeEnum.System);
        mql.addEventListener('change', onChange);
        return () => mql.removeEventListener('change', onChange);
    }, [theme]);

    const value = useMemo(() => ({ theme, setTheme }), [theme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
    return ctx;
}
