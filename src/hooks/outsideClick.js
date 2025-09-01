import { useEffect } from "react";

const useOutsideClick = (ref, callback, enabled = true) => {
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                callback();
            }
        };

        if (enabled) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [ref, callback, enabled]);
};

export default useOutsideClick;
