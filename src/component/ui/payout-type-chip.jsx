import { useSelector } from "react-redux";


const PayoutTypeChip = ({type}) => {
    const config = useSelector((state) => state.config.config);

    const getPaymentTypeName = (types, id) => {
        const foundType = types.find((type) => type.id === id);
        return foundType ? foundType.name : 'Unknown type';
    };

    return getPaymentTypeName(config.transaction_payout_types, type)
}
export default PayoutTypeChip;