import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Button, { ButtonTypeEnum as ButtonTypes } from "@/*/component/ui/button/button.jsx";
import Icon from "@/*/component/ui/icon/icon.jsx";

const TableColumnsVisibilityToggle = ({options = [], onSelectionChange}) => {
    const [isOpened, setIsOpened] = useState(false);
    const [selectedOptions, setSelectedOptions] = useState([]);
    const dropdownMenuRef = useRef(null);

    const closeOpenMenus = (e) => {
        if (!dropdownMenuRef.current?.contains(e.target)) {
            setIsOpened(false)
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', closeOpenMenus);

        return () => {
            document.removeEventListener('mousedown', closeOpenMenus);
        }
    }, [])

    useEffect(() => {
        const selected = options.filter(option => option.selected).map(option => option.id);
        setSelectedOptions(selected);
    }, [options]);


    const handleOptionChange = useCallback(
            (option) => {
                setSelectedOptions(prevSelected => {
                    return prevSelected.includes(option.id)
                            ? prevSelected.filter(id => id !== option.id)
                            : [...prevSelected, option.id];
                });

                onSelectionChange(option);

            },
            [onSelectionChange]
    );


    return (
            <div className="table-column-visibility-toggle-wrapper" ref={dropdownMenuRef}>
                    <div className="dropdown">
                        <Button className="table-column-visibility-toggle" type={ButtonTypes.StrokeBlack}
                                onClick={() => setIsOpened(prev => !prev)}
                        >
                          <Icon name="columns" className="refund-icon"/>
                        </Button>
                        {isOpened && (
                                <div className="dropdown-menu-app">
                                    {options.map((option) => (
                                            <div key={option.id} className="option-container">
                                                <label>
                                                    {option.name}
                                                    <input
                                                            type="checkbox"
                                                            name={option.id}
                                                            checked={selectedOptions.includes(option.id)}
                                                            onChange={() => handleOptionChange(option)}
                                                    />
                                                </label>
                                            </div>
                                    ))}
                                </div>
                        )}
                    </div>
                </div>

    );
};

export default TableColumnsVisibilityToggle;
