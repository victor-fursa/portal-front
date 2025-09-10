import Modal from "react-bootstrap/Modal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {useEffect, useState} from "react";
import Loader from "@/*/component/ui/loader/Loader.jsx";
import Button, { ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import { transactionCreateListReportAction } from "@actions/transactions-create-list-report.js";
import toast from "bootstrap/js/src/toast.js";

const CreateReportModal = ({showCreateReportModal, onCloseCreateReportModal, filter}) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();

    const config = useSelector((state) => state.config.config);

    const defaultCheckedState = config.transaction_fields.reduce((acc, checkbox) => {
        acc[checkbox.id] = true;
        return acc;
    }, {});

    const [selectedFieldOptions, setSelectedFieldOptions] = useState(defaultCheckedState);
    const [loading, setLoading] = useState(false);
    const [successDownloadedReport, setSuccessDownloadedReport] = useState(false);
    const [step, setStep] = useState('action');

    const handleSelectFieldsChange = (event) => {
        const {name, checked} = event.target;
        setSelectedFieldOptions(prevState => ({
            ...prevState,
            [name]: checked
        }));
    };
    const handleDownloadCSV = () => {
        downloadTransactionsList(
            filter,
            Object.keys(selectedFieldOptions).filter(key => selectedFieldOptions[key]).map(key => parseInt(key)),
            2
        );
    }
    const handleDownloadXLS = () => {
        downloadTransactionsList(
            filter,
            Object.keys(selectedFieldOptions).filter(key => selectedFieldOptions[key]).map(key => parseInt(key)),
            1
        );
    }

    const downloadTransactionsList = async (filter, fields, downloadedFileType) => {
        try {
            setLoading(true);
            const response = await dispatch(transactionCreateListReportAction(
                Object.fromEntries(Object.entries(filter).map(([key, value]) => [key, value === '' ? null : value])),
                fields,
                downloadedFileType
            ));
            setSuccessDownloadedReport(response.data.status === 2);
            setStep('message');
        } catch (error) {
            toast.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setStep('action');
    }, [showCreateReportModal]);

    return (
            <Modal className="refund-modal download-modal" show={showCreateReportModal}
                   onHide={onCloseCreateReportModal}>
                <Modal.Header closeButton>
                    {step === 'action' &&  'Please choose fields to download'}
                </Modal.Header>
                <Modal.Body>
                    <div className="ui-modal-content">
                        {loading && <Loader centered={true} isOverlay={true} size={40}/>}
                        {step === 'action' && config.transaction_fields.map((item) => (
                                <div key={item.id}>
                                    <label key={item.id}>
                                        <input
                                                type="checkbox"
                                                name={item.id}
                                                checked={selectedFieldOptions[item.id] || false}
                                                onChange={handleSelectFieldsChange}
                                        />
                                        {t(item.name)}
                                    </label>
                                </div>
                        ))}
                        {
                                step === 'message' && (
                                        <div className="d-flex flex-column justify-content-center align-items-center">
                                            <img src={successDownloadedReport ? '/icons/refund-success.svg' : '/icons/refund-fail.svg'}
                                                 alt="Status"/>
                                            <div className="text-center mt-4">
                                                {successDownloadedReport ? 'Report successfully created' : 'Something went wrong, please try again later'}
                                            </div>
                                        </div>
                                )
                        }
                    </div>
                </Modal.Body>
                {step === 'action' && (
                <Modal.Footer>
                    <Button onClick={handleDownloadCSV}
                            disabled={loading}
                            type={ButtonTypeEnum.Primary}
                            className="apply-button">
                        Download CSV
                    </Button>
                    <Button onClick={handleDownloadXLS}
                            disabled={loading}
                            type={ButtonTypeEnum.Primary}
                            className="apply-button">
                        Download XLS
                    </Button>
                </Modal.Footer>
                )}
            </Modal>
    )
}
export default CreateReportModal