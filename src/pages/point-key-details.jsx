import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {useParams} from "react-router-dom";
import {pointKeyDetailsAction} from "@actions/point-key-details.js";
import "react-datetime/css/react-datetime.css";

export const PointKeyDetails = () => {
    const { id, keyId } = useParams();
    const [key, setKey] = useState({});
    const [isLoading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const config = useSelector((state) => state.config.config);

    const pointKeyDetails = async (id, keyId) => {
        try {
            setLoading(true)
            const result = await dispatch(pointKeyDetailsAction(id, keyId));
            if (result.data.status == 2) {
                setLoading(false);
                setKey(result.data.data);
            } else {
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
        }
    };

    const getStatusBackgroundColor = (color, status) => {
        if (status && status.toLowerCase() === 'enabled') {
            return color.color_enabled_background;
        }
        return color.color_disabled_background;
    };

    const getStatusColor = (color, status) => {
        if (status && status.toLowerCase() === 'enabled') {
            return color.color_enabled;
        }
        return color.color_disabled;
    };

    useEffect(() => {
        pointKeyDetails(id, keyId);
    }, [dispatch]);

    if (isLoading) {
        return <div className="loader-container"><div className="loader loader-main-color"></div></div>
    }

    return (
        <div className="App transaction-page">
            {!isLoading && key && (
                <>
                <div className="title-row">
                    <h1>{t('key_details_public_key')} {key.id}</h1>
                    <div className="keys-generic-block">
                        <Link to={'/point/' + key.merchants_point_id + '/key/' + key.id + '/update'}><div className="button-heading icon-button button-filter button-action"><img src='/icons/key.svg' alt='filter'/> {t('key_details_update_button')}</div></Link>
                    </div>
                </div>
                <div className="panel">
                    <div className="transaction-details">
                        <div className="transaction-details-row">
                            <div>{t('key_details_id')}</div>
                            <div>{key.id}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('key_details_merchant_point_id')}</div>
                            <div>{key.merchants_point_id}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('key_details_key_type')}</div>
                            <div>{key.public_key_type}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('key_details_date_start')}</div>
                            <div>{key.date_start}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('key_details_date_end')}</div>
                            <div>{key.date_end}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('key_details_public_key')}</div>
                            <div>{key.public_key}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('key_details_status')}</div>
                            <div><span className="payment-status" style={{backgroundColor: getStatusBackgroundColor(config.colours, key.status), color: getStatusColor(config.colours, key.status)}}>{key.status}</span></div>
                        </div>
                    </div>
                </div>
                </>
            )}
        </div>
    );
}
