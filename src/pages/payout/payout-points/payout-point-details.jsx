import {useTranslation} from "react-i18next";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {useParams} from "react-router-dom";
import "react-datetime/css/react-datetime.css";
import {payoutPointDetailsAction} from "@actions/payout-point-details.js";


export const PayoutPointDetails = () => {
    const { id } = useParams();
    const [point, setPoint] = useState({accounts : [], balances: []});
    const [isLoading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const config = useSelector((state) => state.config.config);
    const pointDetails = async (id) => {
        try {
            setLoading(true)
            const result = await dispatch(payoutPointDetailsAction(id));
            if (result.data.status == 2) {
                setLoading(false);
                setPoint({accounts: result.data.data.accounts, balances: Object.values(result.data.data.balances)});
            } else {
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
        }
    };


    const getStatusBackgroundColor = (color, status) => {
        if (status.toLowerCase() === 'active') {
            return color.color_enabled_background;
        }
        return color.color_disabled_background;
    };

    const getStatusColor = (color, status) => {
        if (status.toLowerCase() === 'active') {
            return color.color_enabled;
        }
        return color.color_disabled;
    };

    useEffect(() => {
        pointDetails(id);
    }, [dispatch]);

    if (isLoading) {
        return <div className="loader-container"><div className="loader loader-main-color"></div></div>
    }

    return (
        <div className="App transaction-page transaction-details-page">

            {!isLoading &&  (
                <>
                    <div className="title-row position-relative">
                        <h1>{t('detail_point')} {id}</h1>
                    </div>
                    {point.accounts && point.accounts.map((item) => (
                    <div key={item.partner_account_id} className="panel">
                        <div className="transaction-details">
                            <div className="transaction-details-row">
                                <div>{t('point_details_name')}</div>
                                <div>{item.name}</div>
                            </div>
                        <div className="transaction-details-row">
                            <div>{t('point_details_status')}</div>
                            <div><span className="payment-status" style={{backgroundColor: getStatusBackgroundColor(config.colours, item.account_status), color: getStatusColor(config.colours, item.account_status)}}>{item.account_status}</span></div>
                        </div>
                        <div className="transaction-details-row">
                            <div>Currencies</div>
                            <div>{item.currencies}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('point_details_open_countries')}</div>
                            <div>{item.available_countries}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('point_details_closed_countries')}</div>
                            <div>{item.banned_countries}</div>
                        </div>
                            {point.balances && point.balances.map((pointBalances, i) =>
                                pointBalances.map((item) => (
                                    <div key={`${i}-${item.id}`} className="transaction-details-row">
                                        <div>{item.currency}</div>
                                        <div>{item.amount}</div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                    ))}

                </>
            )}
        </div>
    );
}
