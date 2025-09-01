export const getLocalStorageValue = (key) => {
    try {
        const item = localStorage.getItem(key);
        return item !== null ? JSON.parse(item) : null;
    } catch (error) {
        console.log(error);
        return null;
    }
};

export const setLocalStorageValue = (key, value) => {
    try {
        const normalizedValue = typeof value === 'string' ? value : JSON.stringify(value);
        localStorage.setItem(key, normalizedValue);
    } catch (error) {
        console.log(error);
    }
};

export const removeLocalStorageValue = (key) => {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.log(error);
    }
};