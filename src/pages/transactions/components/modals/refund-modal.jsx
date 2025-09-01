import Modal from "react-bootstrap/Modal";
import { Link } from "react-router-dom";
import { RoutesEnum } from "@routes/routes.enum.js";
import { transactionRefundAction } from "@actions/transaction-refund.js";
import { Errors } from "@/*/errors.config.js";
import { useDispatch } from "react-redux";
import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import { useState } from "react";
import Loader from "@/*/component/ui/loader/Loader.jsx";

const REFUND_PROCESS_STATE = {
    CONFIRMATION: 'CONFIRMATION',
    IN_PROGRESS: 'IN_PROGRESS',
    REFUND_STATUS: 'REFUND_STATUS'
}
const RefundModal = ({showModal, handleClose, refundId}) => {
    const dispatch = useDispatch();

    const [refundProcessState, setRefundProcessState] = useState(REFUND_PROCESS_STATE.CONFIRMATION);
    const [refundMessage, setRefundMessage] = useState(null);
    const [refundStatus, setRefundStatus] = useState(false);

    const resetModalState = () => {
        setRefundProcessState(REFUND_PROCESS_STATE.CONFIRMATION);
        setRefundMessage(null);
        setRefundStatus(false);
    };

    const onModalClose = () => {
        resetModalState();
        handleClose();
    };
    const processTransactionRefund = async () => {
        setRefundProcessState(REFUND_PROCESS_STATE.IN_PROGRESS);
        try {
            const result = await dispatch(transactionRefundAction(refundId));

            if (result.data.status === 2 && result.data.data && result.data.data.code === Errors.REFUND_PENDING) {
                setRefundMessage('Refund request pending. Please wait for a notification about completion');
                setRefundStatus(true);
                return;
            }
            if (result.data.error && result.data.error.errorCode === Errors.EXPIRED_REFUND_PERIOD) {
                setRefundMessage('Sorry, we can not refund transactions that are older than 30 days')
                return;
            }
            if (result.data.error && result.data.error.errorCode === Errors.ALREADY_REFUNDED) {
                setRefundMessage('This transaction has already been refunded')
                return;
            }
            setRefundMessage('Refund not successful. Please contact support for more details');
        } catch (error) {
            console.error(error);
        } finally {
            setRefundProcessState(REFUND_PROCESS_STATE.REFUND_STATUS);

        }
    };
    return <Modal className="refund-modal" show={showModal} onHide={onModalClose}>
        <Modal.Header closeButton>
        </Modal.Header>
        <Modal.Body>
            {refundProcessState === REFUND_PROCESS_STATE.CONFIRMATION && 'Are you sure you want to refund this?'}
            {refundProcessState === REFUND_PROCESS_STATE.IN_PROGRESS &&
                    <div className="ui-modal-content relative">
                        <Loader isOverlay
                                message="Refund request in progress"
                                size={56}
                        />
                    </div>
            }
            {refundProcessState === REFUND_PROCESS_STATE.REFUND_STATUS &&
                    <>
                        <img src={refundStatus ? "/icons/refund-success.svg" : "/icons/refund-fail.svg"}/>
                        <div className="refund-message">
                            {refundMessage}
                        </div>
                    </>
            }
        </Modal.Body>
        <Modal.Footer>
            {
                    refundProcessState === REFUND_PROCESS_STATE.CONFIRMATION &&
                    <>
                        <Button onClick={onModalClose}
                                size={ButtonSizeEnum.M}
                                type={ButtonTypeEnum.Accent}>
                            Cancel
                        </Button>
                        <Button onClick={processTransactionRefund}
                                className="apply-button"
                                size={ButtonSizeEnum.M}
                                type={ButtonTypeEnum.Primary}>
                            Yes
                        </Button>
                    </>
            }
            {
                    refundProcessState === REFUND_PROCESS_STATE.REFUND_STATUS && !refundStatus &&
                    <>
                        <Link to={RoutesEnum.Support + '?m=Refund ' + refundId}>
                            <Button size={ButtonSizeEnum.M}
                                    type={ButtonTypeEnum.Accent}>
                                Support
                            </Button>
                        </Link>
                        <Button onClick={onModalClose}
                                className="apply-button"
                                size={ButtonSizeEnum.M}
                                type={ButtonTypeEnum.Primary}>
                            Ok
                        </Button>
                    </>
            }
        </Modal.Footer>
    </Modal>
}
export default RefundModal;