import { useEffect, useMemo, useRef, useState } from "react";
import "@styles/multiple-select.scss";

export const MerchantListMultipleSelect = ({
                                               selectedMerchantsIds = [],
                                               merchantsData,
                                               setFieldValue,
                                           }) => {
    const [isOpenMerchantDropdown, setIsOpenMerchantDropdown] = useState(false);
    const merchantDropdownMenuRef = useRef(null);
    const [data, setData] = useState([]);

    useEffect(() => {
        if(!isOpenMerchantDropdown) return;
        const parsedData = merchantsData?.merchantPoints ? merchantsData.merchantPoints.map(item => ({...item, checked: selectedMerchantsIds.includes(item.id) || false})) : []

        setData(parsedData);
    }, [isOpenMerchantDropdown]);


    const closeOpenMenus = (e) => {
        if (!merchantDropdownMenuRef.current?.contains(e.target)) {
            setIsOpenMerchantDropdown(false);
        }
    };

    const selectedCount = useMemo(() => {
        return Object.values(selectedMerchantsIds).filter((isSelected) => isSelected).length;
    }, [selectedMerchantsIds]);

    const handleMerchantIdSelect = (item) => {
        item.checked = !item.checked;
        const value =  item.checked ? [...selectedMerchantsIds, item.id]: selectedMerchantsIds?.filter(el => el !== item.id);
        setFieldValue(`merchant_point_id`, value);
    }
    useEffect(() => {
        document.addEventListener("mousedown", closeOpenMenus);

        return () => {
            document.removeEventListener("mousedown", closeOpenMenus);
        };
    }, []);

    return (
            <div className="dropdown-select dropdown-select-multiple" ref={merchantDropdownMenuRef}>
                <div className="dropdown">
                    <button
                            className="form-select form-control form-control-lg"
                            type="button"
                            onClick={() => setIsOpenMerchantDropdown(!isOpenMerchantDropdown)}
                    >
                        <div className="dropdown-inner">
                            {selectedCount ? `${selectedCount} Selected` : "Select point"}
                        </div>
                    </button>
                    {isOpenMerchantDropdown && (
                            <div className="dropdown-menu-app">
                                {data.map((item) => (
                                        <div key={item.id} className="option-container">
                                            <label>
                                                {`${item.id} ${item.name}`}
                                                <input className="cursor-pointer"
                                                        type="checkbox"
                                                        name={item.id}
                                                        checked={item.checked}
                                                        onChange={() => handleMerchantIdSelect(item)}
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
