import Modal from "react-bootstrap/Modal";
import { useState } from "react";
import { createPayoutFilterAction } from "@actions/saved-filter.js";
import { useDispatch } from "react-redux";
import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";


const CreatePayoutFilterModal = ({showCreateFilterModal, type, onCloseCreateFilterModal, filters, onCreateSavedFilter }) => {
    const dispatch = useDispatch();

    const [paymentFilterName, setPaymentFilterName] = useState('');
    const [notValidName, setNotValidName] = useState(false);

    const processCreatePaymentFilter = async () => {
        setNotValidName(false);
        if (!paymentFilterName.length || paymentFilterName.length > 50) {
            setNotValidName(true);
            return;
        }
        await dispatch(createPayoutFilterAction(filters, paymentFilterName, type));
        onCreateSavedFilter();
        setPaymentFilterName('');
        onCloseCreateFilterModal();
    }
    return (
            <Modal className="refund-modal save-filter-modal" show={showCreateFilterModal} onHide={onCloseCreateFilterModal}>
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>
                    <form className="login-form">
                        <div className="form-group">
                            <label className="form-label" htmlFor="signinSrEmail">Filter name</label>
                            <input
                                    autoComplete="off"
                                    type="text"
                                    className={'form-control simple-input form-control-lg ' + (notValidName ? 'error-control' : '')}
                                    name="transaction_id"
                                    value={paymentFilterName}
                                    onChange={(e) => setPaymentFilterName(e.target.value)}
                                    required=""
                            />
                        </div>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    {/*<div className="button-filter" onClick={() => onCloseCreateFilterModal()} >Cancel</div>*/}
                    {/*<div className="btn-ok" onClick={processCreatePaymentFilter} >Create</div>*/}
                    <Button onClick={() => onCloseCreateFilterModal()}
                            size={ButtonSizeEnum.M}
                            type={ButtonTypeEnum.Accent}>
                        Cancel
                    </Button>
                    <Button onClick={processCreatePaymentFilter}
                            className="apply-button"
                            size={ButtonSizeEnum.M}
                            type={ButtonTypeEnum.Primary}>
                        Create
                    </Button>
                </Modal.Footer>
            </Modal>
)
}
export default CreatePayoutFilterModal