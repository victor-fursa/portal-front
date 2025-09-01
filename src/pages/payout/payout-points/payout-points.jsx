import {useTranslation} from "react-i18next";
import {Link, useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import "react-datetime/css/react-datetime.css";
import {TableStab} from "@/*/component/stab/table-stab.jsx";
import {payoutPointsAction} from "@actions/payout-points.js";

export const PayoutPoints = () => {
    const [paginator, setCurrentPaginator] = useState({page: 1, limit: 9});
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isAdditional, setIsAdditional] = useState(false);
    const points = useSelector((state) => state.payoutPoints.data);
    const isLoading = useSelector((state) => state.payoutPoints.isLoading);
    const config = useSelector((state) => state.config.config);
    const profileData = useSelector((state) => state.profile.profile);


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

    const pointDetails = (id) => {
        navigate('/payout/point/' + id);
    }

    useEffect(() => {
        dispatch(payoutPointsAction(paginator, isAdditional ? points.list : null));
        setIsAdditional(false);
    }, [dispatch, paginator]);

    return (
        <div className="App transaction-page">
            <div className="title-row">
                <h1>{t('points_title')}</h1>
            </div>
            {isLoading && <div className="loader-container"><div className="loader loader-main-color"></div></div>}
            {!isLoading &&
            <table className="table display-lg table-active-rows">
                <thead>
                <tr>
                    <th>#</th>
                    <th>{t('point_details_name')}</th>
                    <th>{t('point_details_status')}</th>
                    <th>Currencies</th>
                </tr>
                </thead>
                <tbody>
                {!isLoading && points.partner_accounts && points.partner_accounts.length && points.partner_accounts.map((item) => (
                    <tr key={item.partner_account_id} onClick={() => pointDetails(item.merchant_point_id)}>
                        <td>{item.merchant_point_id}</td>
                        <td>{item.name}</td>
                        <td><span className="payment-status" style={{
                            backgroundColor: getStatusBackgroundColor(config.colours, item.account_status),
                            color: getStatusColor(config.colours, item.account_status)
                        }}>{item.account_status}</span></td>
                        <td>{item.currencies}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            }
            {!profileData.merchant_ids?.length ? (
                <TableStab/>
            ) : ''}
            <div className="display-sm">
                {!isLoading && points.partner_accounts && points.partner_accounts.length && points.partner_accounts.map((item) => (
                    <div className="panel" key={item.id}>
                        <div className="panel-body">
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">#</div>
                                <div className="panel-body-line-value">{item.merchant_point_id}</div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('point_details_name')}</div>
                                <div className="panel-body-line-value">{item.name}</div>
                            </div>
                            <div className="panel-body-line">
                                <div className="panel-body-line-header">{t('point_details_status')}</div>
                                <div className="panel-body-line-value"><span className="payment-status" style={{
                                    backgroundColor: getStatusBackgroundColor(config.colours, item.account_status),
                                    color: getStatusColor(config.colours, item.account_status
                                    )}}>{item.account_status}</span></div>
                            </div>
                            <Link to={'/payout/point/' + item.merchant_point_id}><div className="action-button">{t('transaction_details_button')}</div></Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
