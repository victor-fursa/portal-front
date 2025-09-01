import { useEffect, useMemo, useRef, useState } from "react";
import "@styles/multiple-select.scss";

export const toMultipleFormSelectOptions = (options, valueAccessor, nameAccessor) => {
    return options.map((option) => ({
        value: option[valueAccessor],
        name: option[nameAccessor],
        id: option[valueAccessor]
    }));
}
export const MultipleFormSelect = ({
                                       selectedIds = [],
                                       data = [],
                                       onChange,
                                       label = "",
                                       fieldName = "selected",
                                       placeholder = "Select Options",
                                       className = '',
                                       displayFormatter = (item) => item.name,
                                       displaySelected =  null,
                                       error
                                   }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [dropdownData, setDropdownData] = useState([]);

    useEffect(() => {
        if (!isOpen) return;
        const enrichedData = data.map((item) => ({
            ...item,
            checked: selectedIds.includes(item.id),
        }));

        setDropdownData(enrichedData);
    }, [isOpen, data, selectedIds]);

    const closeOpenMenus = (e) => {
        if (!dropdownRef.current?.contains(e.target)) {
            setIsOpen(false);
        }
    };

    const handleItemSelect = (item) => {
        const newValue = item.checked
                ? selectedIds.filter((id) => id !== item.id)
                : [...selectedIds, item.id];
        onChange(fieldName, newValue);
    };

    const selectedCount = useMemo(() => selectedIds.length, [selectedIds]);

    useEffect(() => {
        document.addEventListener("mousedown", closeOpenMenus);
        return () => {
            document.removeEventListener("mousedown", closeOpenMenus);
        };
    }, []);

    return (
            <div className={`ui-form-group form-group ${className}`}>
                {label && <label className="form-label">{label}</label>}

                <div className="dropdown-select dropdown-select-multiple" ref={dropdownRef}>
                    <div className="dropdown">
                        <button
                                className="form-select form-control form-control-lg"
                                type="button"
                                onClick={() => setIsOpen(!isOpen)}
                        >  {displaySelected ?
                                <div className="dropdown-inner">
                                    {selectedCount ? `${displaySelected}` : placeholder}
                                </div> :
                                <div className="dropdown-inner">
                                    {selectedCount ? `${selectedCount} Selected` : placeholder}
                                </div>
                        }
                        </button>
                        {isOpen && (
                                <div className="dropdown-menu-app">
                                    {dropdownData.map((item) => (
                                            <div key={item.id} className="option-container">
                                                <label>
                                                    {displayFormatter(item)}
                                                    <input className="cursor-pointer"
                                                           type="checkbox"
                                                           name={item.id}
                                                           checked={item.checked}
                                                           onChange={() => handleItemSelect(item)}
                                                    />
                                                </label>
                                            </div>
                                    ))}
                                </div>
                        )}
                    </div>
                </div>
                {error && <div className="error-message">{error}</div>}
            </div>
    );
};
