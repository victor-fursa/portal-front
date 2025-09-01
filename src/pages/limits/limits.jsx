import { useDispatch, useSelector } from "react-redux";
import { Form, Formik, useFormikContext } from "formik";
import { useEffect, useMemo, useState } from "react";
import * as Yup from 'yup';
import FormSelect, { toFormSelectOptions } from "@/*/component/ui/form-contol/form-select.jsx";
import { pointsAction } from "@actions/points.js";
import FormField from "@/*/component/ui/form-contol/form-field.jsx";
import "@styles/pages/limits-page.scss";
import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import { createPointLimit, fetchPointLimits } from "@slices/pointLimitsSlice.js";
import { fetchCountries } from "@slices/countriesSlice.js";
import { MultipleFormSelect, toMultipleFormSelectOptions } from "@/*/component/ui/form-contol/multiple-form-select.jsx";
import { limitsFormValidationSchema } from "@pages/limits/limits-form-validation-schema.js";
import { toast} from "react-toastify";
import ToastNotification from "@/*/component/ui/toast-notification/toast-notification.jsx";
import Loader from "@/*/component/ui/loader/Loader.jsx";
const defaultValues = {
    amount_volume: '5000000.00',
    amount_volume_percent: '0',
    allowed_country: '',
    amount_single_min: '0.10',
    amount_single_max: '3000.00',
    amount_day: '100000.00',
    amount_month: '100000.00'
};

export const Limits = () => {
    const dispatch = useDispatch();
    const points = useSelector((state) => state.points.data);
    const countries = useSelector((state) => state.countries.data);
    const pointsList = points?.list?.length && points.list.map(point => ({...point, name: `${point.id} ${point.name}`})) || [];
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        dispatch(pointsAction({page: 1, limit: 100}));
        dispatch(fetchCountries());
        setLoading(false);
    }, [dispatch]);


    const initialValues = useMemo(() => ({
        merchant_point_id: pointsList.length ? pointsList[0].id : '',
        ...defaultValues,
    }), [pointsList]);
    const handleOnPointChange = (selectedOption, setFieldValue) => {
        setLoading(true);
        setFieldValue("merchant_point_id", selectedOption.value);
    };

    const handleSubmit = async (values, {setSubmitting}) => {
        setLoading(true);
        try {
            await dispatch(createPointLimit(values));
            toast.success("Point limits successfully saved.");
        } catch (error) {
            toast.error("Error creating point limit");
        } finally {
            setSubmitting(false);
            setLoading(false);
        }
    };
    return (
            <div className="page-container">
                <div className="title-row">
                    <h2>Limits</h2>
                </div>
                <Formik
                        initialValues={initialValues}
                        enableReinitialize
                        validationSchema={limitsFormValidationSchema}
                        onSubmit={handleSubmit}
                >
                    {({values, setFieldValue, touched, errors }) => {
                        return (
                                <div className="limits-form-container position-relative p-4">
                                    <PointLimitsFetcher setLoading={setLoading}/>
                                    <Form noValidate>
                                        {loading &&
                                                <Loader isOverlay size={56} centered/>
                                        }
                                        <div className="form-control-inline mb-4">
                                            <label>Point</label>
                                            <FormSelect
                                                    className="merchant-point"
                                                    name="merchant_point_id"
                                                    onChange={(selectedOption) => handleOnPointChange(selectedOption, setFieldValue)}
                                                    options={toFormSelectOptions(pointsList, 'id', 'name')}
                                            />
                                        </div>
                                        <hr className="mb-4"/>
                                        <h3>Volume Alerts</h3>
                                        <div className="grid grid-cols-2 limits-range mb-8">
                                            <div className="limits-label">Monthly Volume (EUR)</div>
                                            <FormField
                                                    isPriceFormat
                                                    className="mb-4"
                                                    name="amount_volume"
                                            />
                                            <div className="limits-label">Alert Percent (%)</div>
                                            <FormField
                                                    className=""
                                                    isOnlyDigitsAndLetters
                                                    name="amount_volume_percent"
                                            />
                                        </div>

                                        <h3>Available Countries</h3>
                                        <p>
                                            List of countries in ISO-3166 format (alpha-3) separated by semicolons
                                        </p>
                                        <MultipleFormSelect selectedIds={values.allowed_country}
                                                            displaySelected={values?.allowed_country?.length && values.allowed_country.join('; ')}
                                                            className="countries-control mb-8"
                                                            data={toMultipleFormSelectOptions(countries, 'alpha3', 'name') || []}
                                                            onChange={setFieldValue}
                                                            fieldName="allowed_country"
                                                            placeholder="Select Countries"
                                                            error={touched.allowed_country && errors.allowed_country ? errors.allowed_country : ""}
                                                            displayFormatter={(item) => `${item.name}`}/>
                                        <h3>Card Limits</h3>
                                        <div className="flex items-center mb-4">
                                            <div className="transaction-title">Transaction (EUR)</div>
                                            <div className="form-control-inline transaction-min-control">
                                                <label>Min:</label>
                                                <FormField isPriceFormat
                                                           className=""
                                                           name="amount_single_min"
                                                />
                                            </div>
                                            <div className="form-control-inline">
                                                <label>Max:</label>
                                                <FormField isPriceFormat
                                                           className=""
                                                           name="amount_single_max"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-column mb-4">
                                            <div className="flex items-center mb-4">
                                                <div className="limits-label day-control">Day (EUR)</div>
                                                <div className="form-control-inline ">
                                                    <label>Max:</label>
                                                    <FormField isPriceFormat
                                                               className=""
                                                               name="amount_day"
                                                    />
                                                </div>
                                            </div>
                                            <div className="flex items-center mb-4">
                                                <div className="limits-label month-control">Month (EUR)</div>
                                                <div className="form-control-inline">
                                                    <label>Max:</label>
                                                    <FormField isPriceFormat
                                                               className=""
                                                               name="amount_month"
                                                    />
                                                </div>
                                            </div>

                                        </div>
                                        <Button size={ButtonSizeEnum.M}
                                                buttonType="submit"
                                                type={ButtonTypeEnum.Primary}>
                                            Save
                                        </Button>

                                    </Form>
                                </div>
                        )
                    }
                    }
                </Formik>
            </div>
    );
};

const PointLimitsFetcher = ({ setLoading }) => {
    const dispatch = useDispatch();
    const { values, setFieldValue } = useFormikContext();

    useEffect(() => {
        const fetchLimits = async () => {
            if (!values.merchant_point_id) return;

            const result = await dispatch(
                    fetchPointLimits({
                        offset: 0,
                        limit: 100,
                    })
            );

            if (fetchPointLimits.fulfilled.match(result)) {
                const data = result.payload.data;
                const limitData = Array.isArray(data)
                        ? data.find(item => String(item.merchant_point_id) === String(values.merchant_point_id))
                        : data;

                if (limitData) {
                    setFieldValue("amount_volume", limitData.amount_volume);
                    setFieldValue("amount_volume_percent", limitData.amount_volume_percent);
                    setFieldValue("allowed_country", limitData.allowed_country);
                    setFieldValue("amount_single_min", limitData.amount_single_min);
                    setFieldValue("amount_single_max", limitData.amount_single_max);
                    setFieldValue("amount_day", limitData.amount_day);
                    setFieldValue("amount_month", limitData.amount_month);
                } else {
                    setFieldValue('amount_volume', defaultValues.amount_volume);
                    setFieldValue('amount_volume_percent', defaultValues.amount_volume_percent);
                    setFieldValue('allowed_country', defaultValues.allowed_country);
                    setFieldValue('amount_single_min', defaultValues.amount_single_min);
                    setFieldValue('amount_single_max', defaultValues.amount_single_max);
                    setFieldValue('amount_day', defaultValues.amount_day);
                    setFieldValue('amount_month', defaultValues.amount_month);
                }

                setLoading(false);
            }
        };

        fetchLimits();
    }, [values.merchant_point_id, dispatch, setFieldValue]);

    return null;
};

export default Limits;
