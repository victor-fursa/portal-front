import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {useParams} from "react-router-dom";
import {pointDetailsAction} from "@actions/point-details.js";
import "react-datetime/css/react-datetime.css";
import {countryCodes} from "@/*/config/country-codes.js";


export const PointDetails = () => {
    const { id } = useParams();
    const [point, setPoint] = useState({});
    const [isLoading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const config = useSelector((state) => state.config.config);
    const pointDetails = async (id) => {
        try {
            setLoading(true)
            const result = await dispatch(pointDetailsAction(id));
            if (result.data.status == 2) {
                setLoading(false);
                setPoint(result.data.data);
            } else {
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
        }
    };

    const getAllowedCountries = (point) => {
        if (!point.limits_country_rule_collection.length) {
            return '[]';
        }
        const uniqueAllowedCountries = Array.from(new Set(
            point.limits_country_rule_collection
                .flatMap(rule => rule.allowed_country)
                .filter(element => element !== null)
        ));
        return JSON.stringify(uniqueAllowedCountries.map(value => countryCodes.hasOwnProperty(value) ? countryCodes[value] : value));
    }

    const getForbiddenCountries = (point) => {
        if (!point.limits_country_rule_collection.length) {
            return '[]';
        }

        const uniqueForbiddenCountries = Array.from(new Set(
            point.limits_country_rule_collection
                .flatMap(rule => rule.forbidden_country)
                .filter(element => element !== null)
        ));
        return JSON.stringify(uniqueForbiddenCountries.map(value => countryCodes.hasOwnProperty(value) ? countryCodes[value] : value));
    }

    const getStatusBackgroundColor = (color, status) => {
        if (status.toLowerCase() === 'enabled') {
            return color.color_enabled_background;
        }
        return color.color_disabled_background;
    };

    const getStatusColor = (color, status) => {
        if (status.toLowerCase() === 'enabled') {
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

            {!isLoading && point.merchant_point && (
                <>
                    <div className="title-row position-relative">
                        <h1>{t('detail_point')} {point.merchant_point.id}</h1>
                        <div className="display-lg create-access-token">
                            <Link to={'/point/' + point.merchant_point.id + '/access-token'}>
                                <div className="button-heading button-filter button-action"><img src='/icons/key.svg'
                                                                                                 alt='filter'/> {t('point_details_create_access_token_button')}
                                </div>
                            </Link>
                        </div>
                    </div>
                    <div className="panel">
                        <div className="transaction-details">
                            <div className="transaction-details-row">
                                <div>{t('point_details_name')}</div>
                                <div>{point.merchant_point.name}</div>
                            </div>
                        <div className="transaction-details-row">
                            <div>{t('point_details_status')}</div>
                            <div><span className="payment-status" style={{backgroundColor: getStatusBackgroundColor(config.colours, point.merchant_point.status), color: getStatusColor(config.colours, point.merchant_point.status)}}>{point.merchant_point.status}</span></div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('point_details_page_style')}</div>
                            <div>{point.merchant_point.page_style}</div>
                        </div>
                        <div className="transaction-details-row detail-row-button">
                            <div>{t('point_details_keys')}</div>
                            <div><div className="action-button-container"><Link to={'/point/' + point.merchant_point.id + '/keys'}><div className="action-button"><img src='/icons/eye.svg'/></div></Link></div></div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('point_details_open_countries')}</div>
                            <div>{getAllowedCountries(point)}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('point_details_closed_countries')}</div>
                            <div>{getForbiddenCountries(point)}</div>
                        </div>
                        <div className="transaction-details-row">
                            <div>{t('point_details_point_name')}</div>
                            <div>{point.merchant_point.official_name}</div>
                        </div>
                        {point.bank_account_collection?.length  ?
                            <div className="transaction-details-row">
                                <div>{t('point_details_sum_limits')}</div>
                                <div>{point.bank_account_collection[0].amount_min} / {point.bank_account_collection[0].amount_max} {point.bank_account_collection[0].currency} </div>
                            </div>
                        : ''}
                    </div>
                </div>
                </>
            )}
        </div>
    );
}
