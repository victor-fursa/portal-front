import {useEffect, useRef, useState} from "react";

export const MerchantListSelect = ({
       selectedMerchantOption,
       merchantsData,
       handleMerchantOptionClick
   }) => {

    const [isOpenMerchantDropdown, setIsOpenMerchantDropdown] = useState(false);
    const merchantDropdownMenuRef = useRef(null);
    const getMerchantDropdownOptions = () => {
        if (!merchantsData.merchants) {
            return {};
        }
        return merchantsData.merchants.map(merchant => ({
            ...merchant,
            merchantPoints: merchantsData.merchantPoints.filter(point => point.merchant_id === merchant.id)
        }));
    }
    const closeOpenMenus = (e)=> {
        if (!merchantDropdownMenuRef.current?.contains(e.target)) {
            setIsOpenMerchantDropdown(false)
        }
    }
    const handleSelect = (item, merchantId, merchantPointId) => {
        setIsOpenMerchantDropdown(false);
        handleMerchantOptionClick(item, merchantId, merchantPointId);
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
                <button className="form-select form-control form-control-lg" onClick={() => setIsOpenMerchantDropdown(!isOpenMerchantDropdown)}>
                    <div className="dropdown-inner">
                        {selectedMerchantOption || 'Select an option'}
                    </div>
                </button>
                {isOpenMerchantDropdown && (
                    <div className="dropdown-menu-app">
                        {getMerchantDropdownOptions().map((option, index) => (
                            <div key={index}>
                                <div  className="dropdown-item dropdown-item-parent" onClick={() => handleSelect(option, option.id, null)}>
                                    {option.name}
                                </div>
                                {option.merchantPoints.map((point,index) => (
                                    <div key={index} className="dropdown-item" onClick={() => handleSelect(point, option.id, point.id)}>
                                        {point.name}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
