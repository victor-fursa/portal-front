import {useTranslation} from "react-i18next";
import {useState} from "react";
import {useDispatch} from "react-redux";
import {documentsDownloadAction} from "@actions/docs-download.js";
import "react-datetime/css/react-datetime.css";

export const Documents = () => {
    const [isLoading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const { t, i18n } = useTranslation();

    const getDocuments = async (e) => {
        e.preventDefault();
        try {
            const response = await dispatch(documentsDownloadAction());
            const blob = await response.blob();
            if (blob.type === 'application/json') {
                return;
            }
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', "downloaded-file.pdf" );
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            alert(error);
        }
    };

    return (
        <div className="App transaction-page update-key-page document-page">
            <div className="title-row">
                <h1>{t('documents_title')}</h1>
            </div>
            <div className="panel">
                <div className="panel-body">
                    <form
                        autoComplete="off"
                        id="point-key-form"
                        className="js-validate needs-validation login-form"
                        noValidate=""
                        onSubmit={getDocuments}
                    >
                        <div className="form-row">
                            <div className="form-group">
                                {t('documents_text')}
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <div className="d-grid gap-2">
                                    <button id="submit" type="submit" className="btn btn-filter btn-lg">{t('documents_download_button')}</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
