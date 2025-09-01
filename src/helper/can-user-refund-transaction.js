import {useMemo} from "react";
import {useSelector} from "react-redux";

const canUserRefundTransactions = () => {
    const profileData = useSelector((state) => state.profile.profile);
    const canUserRefundTransactions = useMemo(() => {
        if (!profileData || !profileData.scope || !profileData.scope.accessRules) {
            return false;
        }

        const hasTransactionPermission = profileData.scope.accessRules.some(item => {
            return item.permissions.includes("/transaction/refund/")
                || item.permissions.includes("/transaction/")
        });
        return hasTransactionPermission;
    }, [profileData]);
    return canUserRefundTransactions;
};

export default canUserRefundTransactions;