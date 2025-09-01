import {useEffect, useRef, useState} from "react";

export const ReportsTemplateSelect = ({
       selectedOption,
       defaultName,
       reportsTemplates,
       handleTemplateOptionClick,
       showDelete,
   }) => {

    const [isOpenDropdown, setIsOpenDropdown] = useState(false);
    const merchantDropdownMenuRef = useRef(null);

    const closeOpenMenus = (e)=> {
        if (!merchantDropdownMenuRef.current?.contains(e.target)) {
            setIsOpenDropdown(false)
        }
    }
    const handleSelect = (item, action, e) => {
        e.stopPropagation();
        if (action === 'apply') {
            setIsOpenDropdown(false);
        }
        handleTemplateOptionClick(item, action);
    }
    useEffect(() => {
        document.addEventListener('mousedown',closeOpenMenus);

        return () => {
            document.removeEventListener('mousedown',closeOpenMenus);
        }
    }, [])

    return (
        <div className="dropdown-select" ref={merchantDropdownMenuRef}>
            <div className="dropdown" >
                <button type="button" className="form-select form-control form-control-lg" onClick={() => setIsOpenDropdown(!isOpenDropdown)}>
                    <div className="dropdown-inner">
                        {selectedOption?.name || 'Select'}
                    </div>
                </button>
                {isOpenDropdown && (
                    <div className="dropdown-menu-app">
                        <div className="dropdown-item dropdown-item-parent"
                             onClick={(e) => handleSelect({id:0, name: defaultName}, 'apply', e)}>
                            {defaultName}
                        </div>
                        <div className="dropdown-item dropdown-item-parent"
                             onClick={(e) => handleSelect({type: 2, id:1, name: 'Conversion Report'}, 'apply', e)}>
                             Conversion Report
                        </div>
                        <div className="dropdown-item dropdown-item-parent"
                             onClick={(e) => handleSelect({type: 3, id:1, name: 'Conversion Report by payment method'}, 'apply', e)}>
                             Conversion Report by payment method
                        </div>
                        {reportsTemplates.map((option, index) => (
                            <div key={index} className="dropdown-item dropdown-item-parent dropdown-d-flex"
                                 onClick={(e) => handleSelect(option, 'apply', e)}>
                                {option.name}
                                {showDelete ?
                                    <div  onClick={(e) => handleSelect(option, 'delete', e)} className="action-button"><img src='/icons/delete.svg'/></div>
                                : ''}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
