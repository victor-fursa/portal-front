import { useSelector } from "react-redux";


const StatusChip = ({status}) => {
    const config = useSelector((state) => state.config.config);

    const getPaymentStatusName = (statuses, id) => {
        const foundStatus = statuses.find((status) => status.code === id);
        return foundStatus ? foundStatus.name : 'Unknown Status';
    };
    const getPaymentStatusColor = (statuses, id) => {
        const foundStatus = statuses.find((status) => status.code === id);
        return foundStatus ? foundStatus.colour : '#F59E0B';
    };
    const getPaymentStatusBackgroundColor = (statuses, id) => {
        const foundStatus = statuses.find((status) => status.code === id);
        return foundStatus ? foundStatus.background : '#ffffff';
    };


    return (
            <span className="payment-status"
                  style={{
                      backgroundColor: getPaymentStatusBackgroundColor(config.transaction_payment_statuses, status),
                      color: getPaymentStatusColor(config.transaction_payment_statuses, status)
                  }}
            >
            {getPaymentStatusName(config.transaction_payment_statuses, status)}
        </span>)

}
export default StatusChip;