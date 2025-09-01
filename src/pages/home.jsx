import { useTranslation } from 'react-i18next';
import {useDispatch, useSelector} from "react-redux";
import {useEffect, useMemo, useState} from "react";
import {dashboardAction} from "@actions/dashboard.js";
import { Line, Doughnut } from 'react-chartjs-2';
import moment from "moment/moment.js";
import Chart from 'chart.js/auto';
import {pie_colours} from "@/*/config/site-config-default.js";
import {countries} from 'country-data';
import DatePicker from "react-datepicker";
import {MerchantListSelect} from "@/*/component/select/merchant-list-select.jsx";

import colorVariables from "@project/colors.module.scss";
import {LinearGraph} from "@/*/component/graph/linear-graph.jsx";
import {PieGraph} from "@/*/component/graph/pie-graph.jsx";
import {StatisticPanel} from "@/*/component/graph/statistic-panel.jsx";
import {StatisticPanelSmall} from "@/*/component/graph/statistic-panel-small.jsx";
import {GeoChart} from "@/*/component/graph/geo-chart.jsx";
import {forEach} from "react-bootstrap/ElementChildren";
import TrendIndicator from "@/*/component/ui/trend-indicator/trend-indicator.jsx";
import useBreakpoint from "@/*/hooks/breakpoint.js";


export const Home = () => {
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch();
    const dashboardData = useSelector((state) => state.dashboard.data);
    const merchantsData = useSelector((state) => state.merchants.data);
    const profileData = useSelector((state) => state.profile.profile);
    const {isMobile} = useBreakpoint();

    const [merchantId, setMerchantId] = useState('');
    const [merchantPointId, setMerchantPointId] = useState(null);
    const [tab, setTab] = useState(1);

    const [statistic, setStatistic] = useState({});
    const [currencyList, setCurrencyList] = useState([]);
    const [selectedCurrency, setSelectedCurrency] = useState(null);
    const [currencyGeoData, setCurrencyGeoData] = useState([]);
    const [currencyBankData, setCurrencyBankData] = useState([]);
    const [previousPeriodData, setPreviousPeriodData] = useState([]);

    const [allCurrenciesGeoData, setAllCurrenciesGeoData] = useState([]);
    const [allCurrenciesBankData, setAllCurrenciesBankData] = useState([]);
    const [allCurrenciesStatistic, setAllCurrenciesStatistic] = useState({});

    const today = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return today;
    }, []);

    const [startDate, setStartDate] = useState(today);
    const [endDate, setEndDate] = useState(today);
    const [calendarOpen, setCalendarOpen] = useState(false);

    const onDateChange = (e) => {
        setStartDate(e[0]);
        setEndDate(e[1]);
    }

    const handleCalendarOpen = () => {
        setCalendarOpen(true);
    };

    const handleCalendarClose = () => {
        setCalendarOpen(false);
    };

    const handleRawDateInput = (e) => {
        const value = e.target.value;
        if (!value) return;
        const parts = value.split('-').map(part => part.trim());

        if (parts.length === 2) {
            const start = moment(parts[0], 'DD.MM.YYYY', true);
            const end = moment(parts[1], 'DD.MM.YYYY', true);

            if (start.isValid() && end.isValid()) {
                setStartDate(start.toDate());
                setEndDate(end.toDate());
            }
        }
    };

    const [selectedMerchantOption, setSelectedMerchantOption] = useState(null);

    const tabs = [
        {key: 1, name: "Overview"},
        {key: 2, name: "Conversion"},
        {key: 3, name: "Geography"},
        {key: 4, name: "Banks"}
    ]
    const isLoading = useSelector((state) => state.dashboard.isLoading);

    const onChangeMerchant = (e) => {
        setMerchantId(parseInt(e.target.value));
        setSelectedMerchantOption(getMerchantName(merchantsData, parseInt(e.target.value)));
    }
    const reducePieChartData = (data, nameProperty, otherPropertyValue) => {
        data = data.map(obj => {
            return {
                ...obj,
                "ord": obj[nameProperty] === otherPropertyValue ? -1 : obj.count,
            }
        });
        const totalCount = data.reduce((total, obj) => total + obj.count, 0);
        data = data.sort((a,b) => {return b.ord - a.ord;})
        let reducedArray = data;
        if (data.length > 9) {
            // Reduce the array to 9 elements
            reducedArray = data.slice(0, 9);
            const otherElements = data.slice(9);

            // Sum the count properties of the reduced elements
            const otherCount = otherElements.reduce((total, obj) => total + obj.count, 0);
            const otherObject = {
                count: otherCount
            }
            otherObject[nameProperty] = otherPropertyValue;
            const existingIndex = reducedArray.findIndex(obj => obj[nameProperty] === otherObject[nameProperty]);

            if (existingIndex !== -1) {
                otherObject.count += reducedArray[existingIndex].count;
                reducedArray[existingIndex] = otherObject;
            } else {
                reducedArray.push(otherObject);
            }
        }

        return reducedArray.map((obj, key) => {
            return {
                ...obj,
                "value": parseFloat(obj.count/totalCount * 100).toFixed(2),
                "color": pie_colours[key % parseInt(pie_colours.length)],
            }
        });
    }
    const bankData = reducePieChartData(currencyBankData, 'bank_name', 'other_bank');
    const geoData = reducePieChartData(currencyGeoData, 'country_code', 'OC');

    const bankDataAllCurrencies = reducePieChartData(allCurrenciesBankData, 'bank_name', 'other_bank');
    const geoDataAllCurrencies = reducePieChartData(allCurrenciesGeoData, 'country_code', 'OC');

    const pieDataBank = {
        labels: bankDataAllCurrencies.length ? bankDataAllCurrencies.map(item => item.bank_name) : ['empty'],
        datasets: [
            {
                label: '%',
                data: bankDataAllCurrencies.length ? bankDataAllCurrencies.map(item => item.value) : [100],
                backgroundColor: bankDataAllCurrencies.length ? bankDataAllCurrencies.map(item => item.color) : [colorVariables.pieEmptyBackground],
                borderColor: bankDataAllCurrencies.length ? bankDataAllCurrencies.map(item => item.color) : [colorVariables.pieEmptyBackground],
                borderWidth: 1,
            },
        ],
    };
    const geoChartData = () => {
        let data = [["Country", "Place", { role: "annotation" }]];
        let options =  {
            colors: [],
            values: []
        };
        if (geoDataAllCurrencies.length) {
            geoDataAllCurrencies.forEach((item, index) => {
                if (item.country_code.length === 2) {
                    data.push([item.country_code, index + 1, item.count])
                    options.colors.push(item.color);
                    options.values.push(index + 1);
                }
            });
        }
        if (data.length === 1) {
            data = [["Country", "Place"]];
        }
        return {data, options: {
            colorAxis: options,
            datalessRegionColor: "#f5f5f5",
            legend: 'none',
        }};
    };

    const optionsPie = {
        plugins: {
            legend: {
                display: false
            },
        },
        cutout: 35
    }

    const getMerchantName = (merchantsData, merchantId) => {
        if (merchantsData.merchants) {
            let merchant = merchantsData.merchants.find((item) => {
                return item.id === merchantId;
            })
            return merchant ? merchant.name : '';
        } else {
            return '';
        }
    }

    const handleTabChange = (tab) => {
        if (tab.key === 1 && merchantPointId) {
            setMerchantPointId(null);
            setSelectedMerchantOption(getMerchantName(merchantsData, merchantId));
        }
        if (tab.key !== 1 && !selectedMerchantOption) {
            setSelectedMerchantOption(merchantsData.merchants?.length ? merchantsData.merchants[0].name : null);
        }
        window.location.hash = `${tab.name}`;
        setTab(tab.key);
    }


    const displayConversion = () => {
        return tab === 1;
    }

    const displayDetailedConversion = () => {
        return tab === 2;
    }

    const displayChartGeo = () => {
        return tab === 3;
    }

    const displayChartBank = () => {
        return tab === 4;
    }

    const displayDropdown = () => {
        return tab !==1;
    }

    const handleMerchantOptionClick = (item, merchantId, merchantPointId) => {
        setSelectedMerchantOption(item.name);
        setMerchantId(merchantId);
        setMerchantPointId(merchantPointId);
    };

    useEffect(() => {
        const hash = window.location.hash;
        if (hash) {
            const tabName = hash.replace('#', '');
            const matchingTab = tabs.find(tab => tab.name.toLowerCase() === tabName.toLowerCase());
            if (matchingTab) {
                handleTabChange(matchingTab);
            }
        }
        if (!merchantId) {
            setMerchantId(merchantsData.merchants?.length ? merchantsData.merchants[0].id : '');
        }
    }, [merchantsData]);

    const calculateRation = (success, total) => {
        if (!success) {
            success = 0;
        }
        if (!total) {
            total = 0;
        }
        if (parseInt(total) === 0) return 0;
        return (success/total * 100).toFixed(2)
    }

    useEffect(() => {
        if (!calendarOpen && startDate && endDate) {
            dispatch(dashboardAction(
                moment(startDate).format('YYYY-MM-DD HH:mm:ss'),
                moment(endDate).add(1, 'days').format('YYYY-MM-DD HH:mm:ss'),
                merchantId,
                merchantPointId
            ));
        }
    }, [dispatch, merchantId, merchantPointId, calendarOpen, startDate, endDate]);

    useEffect(() => {
        if (dashboardData.currencies) {
            setCurrencyList(dashboardData.currencies)
            setSelectedCurrency(dashboardData.currencies[0]);
            onDefaultCurrencyStatisticChange(selectedCurrency);

            let allStatistic = Object.keys(dashboardData.statistic).map(key => {
                return {
                    ...dashboardData.statistic[key]
                }
            }).reduce((totals, item) => {
                return {
                    success_count: totals.success_count + item.success_count,
                    total_count: totals.total_count + item.total_count,
                    chargeback_count: totals.chargeback_count + item.chargeback_count,
                    refund_count: totals.refund_count + item.refund_count,
                };
            }, {success_count: 0, total_count: 0, chargeback_count: 0, refund_count: 0})
            setAllCurrenciesStatistic(allStatistic);
            let allBankData = Object.values(dashboardData.byBank).flat();
            allBankData = allBankData.reduce((acc, curr) => {
                const existingBank = acc.find(item => item.bank_name === curr.bank_name);
                if (existingBank) {
                    // If bank_name already exists, add the count
                    existingBank.count += curr.count;
                } else {
                    // If bank_name doesn't exist, add the bank to the accumulator
                    acc.push({ bank_name: curr.bank_name, count: curr.count });
                }
                return acc;
            }, []);
            setAllCurrenciesBankData(allBankData);
            let allGeoData = Object.values(dashboardData.byCountry).flat();
            allGeoData = allGeoData.reduce((acc, curr) => {
                const existingCountry = acc.find(item => item.country_code === curr.country_code);
                if (existingCountry) {
                    // If bank_name already exists, add the count
                    existingCountry.count += curr.count;
                } else {
                    // If bank_name doesn't exist, add the bank to the accumulator
                    acc.push({ country_code: curr.country_code, count: curr.count });
                }
                return acc;
            }, []);
            setAllCurrenciesGeoData(allGeoData);
        }
    }, [dashboardData]);

    useEffect(() => {
        onDefaultCurrencyStatisticChange(selectedCurrency);
    }, [selectedCurrency]);

    const onDefaultCurrencyStatisticChange = (selectedCurrency) => {
        if (!selectedCurrency) return;

        setStatistic(dashboardData.statistic[selectedCurrency] ?? {});
        setCurrencyGeoData(dashboardData.byCountry[selectedCurrency] ?? []);
        setCurrencyBankData(dashboardData.byBank[selectedCurrency] ?? []);
        setPreviousPeriodData(dashboardData.previousPeriod[selectedCurrency] ?? []);
    }

    return (
        <div className="App dashboard-page">
            <div className="title-row">
                <h1>{t('menu_dashboards')}</h1>
            </div>
            <div className="dashboard-tabs">
                {tabs.map((item) => (
                    <div key={item.key} onClick={() => handleTabChange(item)}
                         className={'dasboard-tabs-item ' + (item.key === tab ? 'active' : '')}>{item.name}</div>
                ))}
            </div>
            <div className="select-container">
                <div className="select-group">
                    <div className="select-label">Point</div>
                    {!displayDropdown() && merchantsData.merchants?.length ? (
                        <div className="dropdown-select">
                            <select className="form-select form-control form-control-lg"
                                    aria-label="Default select example"
                                    name="payment_status_id"
                                    value={merchantId}
                                    onChange={onChangeMerchant}>
                                {merchantsData && merchantsData.merchants && merchantsData.merchants.map((item) => (
                                    <option key={item.id} value={item.id}>{item.name}</option>
                                ))}
                            </select>
                        </div>
                    ) : ''}
                    {displayDropdown() && merchantsData.merchants?.length ? (
                        <MerchantListSelect
                            selectedMerchantOption={selectedMerchantOption}
                            merchantsData={merchantsData}
                            handleMerchantOptionClick={handleMerchantOptionClick}
                        />
                    ) : ''}
                </div>
                {!merchantsData.merchants?.length ? (<div></div>) : ''}
                <div className="select-group">
                    <div className="select-label">Date range</div>
                    <div className="period-select">
                        <div className="form-group">
                            <DatePicker
                                showIcon
                                icon={<svg width="16" height="18" viewBox="0 0 16 18" fill="none"
                                           xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M14.6668 8.16667H1.3335M14.6668 8.16667V14.8333C14.6668 15.7538 13.9206 16.5 13.0002 16.5H3.00016C2.07969 16.5 1.3335 15.7538 1.3335 14.8333V4.83333C1.3335 3.91286 2.07969 3.16667 3.00016 3.16667H13.0002C13.9206 3.16667 14.6668 3.91286 14.6668 4.83333V8.16667ZM10.5002 1.5V4.83333M5.50016 1.5V4.83333"
                                        stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                }
                                onFocus={handleCalendarOpen}
                                onCalendarClose={handleCalendarClose}
                                className="form-control simple-input form-control-lg"
                                dateFormat="dd.MM.YYYY"
                                selectsRange={true}
                                startDate={startDate}
                                endDate={endDate}
                                calendarStartDay={1}
                                maxDate={new Date()}
                                showPreviousMonths
                                popperPlacement="bottom-end"
                                onChangeRaw={handleRawDateInput}
                                monthsShown={isMobile ? 1 : 2} onChange={(e) => onDateChange(e)}/>
                        </div>
                    </div>
                </div>
            </div>
            {isLoading && <div className="loader loader-main-color"></div>}
            {!isLoading && displayConversion() && (
                <>
                    <div className="select-container">
                        <div className="select-group">
                            <div className="select-label">Transactions in all currencies</div>
                        </div>
                    </div>
                    <div className='statistic-container'>
                        <div className='statistic-three-in-row'>
                            <StatisticPanelSmall
                                name='Successful Transactions'
                                image='ok-sign-new'
                                total={allCurrenciesStatistic.total_count}
                                success={allCurrenciesStatistic.success_count}
                            />
                            <StatisticPanelSmall
                                name='Refund'
                                image='exchange-dollar'
                                success={allCurrenciesStatistic.refund_count}
                            />
                            <StatisticPanelSmall
                                name='Disput'
                                image='chat-alert-left'
                                success={allCurrenciesStatistic.chargeback_count}
                            />
                        </div>
                    </div>
                    <div className="select-container">
                    <div className="select-group">
                        <div className="select-label">Transactions in</div>
                        <div className="dropdown-select">
                            <select className="form-select form-control form-control-lg"
                                    aria-label="Default select example"
                                    name="selectedCurrency"
                                    value={selectedCurrency ?? ''}
                                    onChange={(e) => setSelectedCurrency(e.target.value)}>
                                {currencyList.length && currencyList.map((item) => (
                                    <option key={item} value={item}>{item !== 'XXL' ? item : 'USD'}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
                    <div className='statistic-container'>
                    <div className='statistic-three-in-row'>
                        <StatisticPanel
                            name='Successful Transactions'
                            image='ok-sign-new'
                            amount={statistic.success_amount}
                            total={statistic.total_count}
                            success={statistic.success_count}
                            currency={statistic.currency}
                        >
                            <TrendIndicator previousValue={previousPeriodData?.success_amount ?? 0}
                                            currentValue={statistic?.success_amount ?? 0}/>
                        </StatisticPanel>
                        <StatisticPanel
                            name='Refund'
                            image='exchange-dollar'
                            amount={statistic.refund_amount}
                            success={statistic.refund_count}
                            currency={statistic.currency}
                        >
                            <TrendIndicator previousValue={previousPeriodData?.refund_amount ?? 0}
                                            currentValue={statistic?.refund_amount ?? 0}/>
                        </StatisticPanel>
                        <StatisticPanel
                            name='Disput'
                            image='chat-alert-left'
                            amount={statistic.chargeback_amount}
                            success={statistic.chargeback_count}
                            currency={statistic.currency}
                        >
                            <TrendIndicator previousValue={previousPeriodData?.chargeback_amount ?? 0}
                                            currentValue={statistic?.chargeback_amount ?? 0}/>
                        </StatisticPanel>
                        <StatisticPanel
                            name='Visa'
                            image='visa'
                            amount={statistic.visa_amount}
                            success={statistic.visa_count}
                            currency={statistic.currency}
                        >
                            <TrendIndicator previousValue={previousPeriodData?.visa_amount ?? 0}
                                            currentValue={statistic?.visa_amount ?? 0}/>
                        </StatisticPanel>
                        <StatisticPanel
                            name='Mastercard'
                            image='mastercard'
                            amount={statistic.master_amount}
                            success={statistic.master_count}
                            currency={statistic.currency}
                        >
                            <TrendIndicator previousValue={previousPeriodData?.master_amount ?? 0}
                                            currentValue={statistic?.master_amount ?? 0}/>
                        </StatisticPanel>
                        <StatisticPanel
                            name='Other'
                            amount={statistic.other_amount}
                            success={statistic.other_count}
                            currency={statistic.currency}
                        >
                            <TrendIndicator previousValue={previousPeriodData?.other_amount ?? 0}
                                            currentValue={statistic?.other_amount ?? 0}/>
                        </StatisticPanel>
                    </div>
                    <div className='statistic-two-in-row'>
                        <StatisticPanel
                            name='Apple Pay'
                            image='apple-pay-logo'
                            amount={statistic.apple_amount}
                            success={statistic.apple_count}
                            currency={statistic.currency}
                        >
                            <TrendIndicator previousValue={previousPeriodData?.apple_amount ?? 0}
                                            currentValue={statistic?.apple_amount ?? 0}/>
                        </StatisticPanel>
                        <StatisticPanel
                            name='Google Pay'
                            image='google-pay-logo'
                            amount={statistic.google_amount}
                            success={statistic.google_count}
                            currency={statistic.currency}
                        >
                            <TrendIndicator previousValue={previousPeriodData?.google_amount ?? 0}
                                            currentValue={statistic?.google_amount ?? 0}/>
                        </StatisticPanel>
                    </div>
                    <div className='statistic-three-in-row'>
                        <div className="panel">
                            <div className="dashboard-card dashboard-card-conversion">
                                <div className="conversion-item">
                                    <div className="pie animate" style={{
                                        ["--p"]: calculateRation(statistic.success_count, statistic.total_count),
                                        ["--c"]: colorVariables.mainColor
                                    }}>{calculateRation(statistic.success_count, statistic.total_count)}%
                                    </div>
                                    <div className="graph-title-small">Conversion chart</div>
                                </div>
                                {statistic.chargebacks
                                && statistic.chargebacks.visa_count ? (
                                    <div className="conversion-item">
                                        <div className="pie animate" style={{
                                            ["--p"]: calculateRation(statistic.chargebacks.visa_chargeback_count, statistic.chargebacks.visa_count),
                                            ["--c"]: colorVariables.mainColor
                                        }}>{calculateRation(statistic.chargebacks.visa_chargeback_count, statistic.chargebacks.visa_count)}%
                                        </div>
                                        <div className="graph-title-small">Chargeback ratio Visa</div>
                                    </div>
                                ) : ''}
                                {statistic.chargebacks
                                && statistic.chargebacks.master_count ? (
                                    <div className="conversion-item">
                                        <div className="pie animate" style={{
                                            ["--p"]: calculateRation(statistic.chargebacks.master_chargeback_count, statistic.chargebacks.master_count),
                                            ["--c"]: colorVariables.mainColor
                                        }}>{calculateRation(statistic.chargebacks.master_chargeback_count, statistic.chargebacks.master_count)}%
                                        </div>
                                        <div className="graph-title-small">Chargeback ratio MS</div>
                                    </div>
                                ) : ''}
                            </div>
                        </div>
                        <div className='panel pie-charts-wrapper cursor-pointer' onClick={() => handleTabChange(3)}>
                            <div className='pie-chart dashboard-card'>
                                <div className="graph-title">Geography</div>
                                <div className="pie-chart-columns">
                                    {geoData.length ? (
                                        <div className="lengend-geo-container">
                                            {geoData.slice(0, 4).map((item, key) => (
                                                <div key={key} className="legend-row">
                                                    <div className="legend-row-name">
                                                        <span className="legent-row-color"
                                                              style={{'backgroundColor': item.color}}></span>
                                                        {countries[item.country_code] ? countries[item.country_code].name : t('other_country')}
                                                    </div>
                                                    <div className="legend-row-value">
                                                        <span className="legent-row-color"></span>
                                                        {item.value} %
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="lengend-bank-container">
                                            <div></div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className='panel pie-charts-wrapper cursor-pointer' onClick={() => handleTabChange(4)}>
                            <div className='pie-chart dashboard-card'>
                                <div className="graph-title">Banks</div>
                                <div className="pie-chart-columns">
                                    {bankData.length ? (
                                        <div className="lengend-geo-container">
                                            {bankData.slice(0, 4).map((item, key) => (
                                                <div key={key} className="legend-row">
                                                    <div className="legend-row-name">
                                                        <span className="legent-row-color"
                                                              style={{'backgroundColor': item.color}}></span>
                                                        {t(item.bank_name)}
                                                    </div>
                                                    <div className="legend-row-value">
                                                        <span className="legent-row-color"></span>
                                                        {item.value} %
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="lengend-bank-container">
                                            <div></div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                </>
            )}
            {!isLoading && displayDetailedConversion() && (
                <>
                    <div className="graph-panel">
                        <div className="graph-title">Conversion by Card chart</div>
                        <div style={{width: '100%', height: '250px'}}>
                            <LinearGraph data={dashboardData?.graphByAcquiringType?.card ?? []}
                                         startDate={startDate}
                                         endDate={endDate}/>
                        </div>
                    </div>
                    <div className="graph-panel">
                        <div className="graph-title">Conversion by Apple chart</div>
                        <div style={{width: '100%', height: '250px'}}>
                            <LinearGraph data={dashboardData?.graphByAcquiringType?.apple ?? []}
                                         startDate={startDate}
                                         endDate={endDate}/>
                        </div>
                    </div>
                    <div className="graph-panel">
                        <div className="graph-title">Conversion by Google chart</div>
                        <div style={{width: '100%', height: '250px'}}>
                            <LinearGraph data={dashboardData?.graphByAcquiringType?.google ?? []}
                                         startDate={startDate}
                                         endDate={endDate}/>
                        </div>
                    </div>
                </>
            )}
            {!isLoading && (
                <div className="pie-charts-wrapper">
                    {displayChartGeo() && (
                        <div className={'pie-chart' + (tab === 3 ? ' pie-chart-big' : '')}>
                            {tab !== 3 && (<div className="graph-title">Geography</div>)}
                            <div className="pie-chart-columns">
                                {!profileData.merchant_ids?.length ? (
                                    <div className='empty-merchants-chart-message'>
                                        There is no data here yet. <br/>
                                        The data will appear as soon as you start working.
                                    </div>
                                ) : (
                                    <>
                                        <div className="pie-chart-container">
                                            <GeoChart geoChartData={geoChartData()}/>
                                        </div>
                                        {geoDataAllCurrencies.length ? (
                                            <div className="lengend-geo-container">
                                                {geoDataAllCurrencies.map((item, key) => (
                                                    <div key={key} className="legend-row">
                                                        <div className="legend-row-name">
                                                                <span className="legent-row-color"
                                                                      style={{'backgroundColor': item.color}}></span>
                                                            {countries[item.country_code] ? countries[item.country_code].name : t('other_country')}
                                                        </div>
                                                        <div className="legend-row-value">
                                                            <span className="legent-row-color"></span>
                                                            {item.value} %
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="lengend-bank-container">
                                                <div></div>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                    {displayChartBank() && (
                        <div className={'pie-chart' + (tab === 4 ? ' pie-chart-big' : '')}>
                            {tab !== 4 && (<div className="graph-title">Banks</div>)}
                            <div className="pie-chart-columns">
                                {!profileData.merchant_ids?.length ? (
                                    <div className='empty-merchants-chart-message'>
                                        There is no data here yet. <br/>
                                        The data will appear as soon as you start working.
                                    </div>
                                ) : (
                                    <>
                                        <div className="pie-chart-container">
                                            <Doughnut data={pieDataBank} options={optionsPie}/>
                                        </div>
                                        {bankDataAllCurrencies.length ? (
                                            <div className="lengend-bank-container">
                                                {bankDataAllCurrencies.map((item, key) => (
                                                    <div key={key} className="legend-row">
                                                        <div className="legend-row-name">
                                                                <span className="legent-row-color"
                                                                      style={{'backgroundColor': item.color}}></span>
                                                            {t(item.bank_name)}
                                                        </div>
                                                        <div className="legend-row-value">
                                                            <span className="legent-row-color"></span>
                                                            {item.value} %
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="lengend-bank-container">
                                                <div></div>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}

        </div>
    )
}