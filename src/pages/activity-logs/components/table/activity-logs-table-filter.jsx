import { useEffect, useRef, useState } from "react";
import { Form, Formik } from "formik";
import { fetchMembers, fetchUserRoles } from "@slices/membersSlice.js";
import { useDispatch, useSelector } from "react-redux";
import DatetimeRangePicker from "@/*/component/ui/datetime-range-picker/datetime-range-picker.jsx";
import moment from "moment/moment.js";
import FormSelect, { toFormSelectOptions } from "@/*/component/ui/form-contol/form-select.jsx";

const INITIAL_DATE_FORMAT = "YYYY-MM-DD HH:mm:ss";

const ActivityLogsTableFilter = ({onFilterApply, initialFilterState}) => {
    const dispatch = useDispatch();
    const roles = useSelector((state) => state.members.roles.list);
    const [users, setUsers] = useState([]);

    useEffect(() => {
                const fetchData = async () => {
                    await dispatch(fetchUserRoles());
                    const usersData = await dispatch(fetchMembers({offset: 0, limit: 100})).unwrap();
                    if (usersData?.users) {
                        const users = usersData.users.map(user => ({...user, full_name: user.name || user.email}));
                        setUsers(users);
                    }
                };
                fetchData()
            }
            , [])

    const applyFilter = (filters) => {
        onFilterApply(filters);
    };

    return (
            <Formik
                    initialValues={initialFilterState}
            >
                {({values, setFieldValue}) => {
                    useEffect(() => {
                        applyFilter(values);
                    }, [values.user_id]);


                    useEffect(() => {
                        applyFilter(values);
                    }, [values.role]);

                    return (
                            <Form className="" noValidate>
                                <div className="ui-filter-container justify-start activity-log-filter-container">
                                    <DatetimeRangePicker label="Date Range:"
                                                         placeholder="Please Select"
                                                         className="activity-log-period-control"
                                                         startDateControlValue={values.date_from}
                                                         endDateControlValue={values.date_to}
                                                         onDateValueChange={({startDate, endDate}) => {
                                                             setFieldValue('date_from', startDate);
                                                             setFieldValue('date_to', endDate);
                                                             const filters = {
                                                                 ...values,
                                                                 date_from: startDate,
                                                                 date_to: endDate
                                                             }
                                                             applyFilter(filters);
                                                         }}
                                    />
                                    <FormSelect label="User"
                                                name="user_id"
                                                className=""
                                                placeholder="Select"
                                                includeAllOption
                                                options={toFormSelectOptions(users, 'id', 'full_name')}/>

                                    <FormSelect label="Role"
                                                name="role"
                                                className=""
                                                placeholder="Select"
                                                includeAllOption
                                                options={toFormSelectOptions(roles, 'value', 'name')}/>
                                </div>
                            </Form>
                    )
                }}
            </Formik>
    );
};
export default ActivityLogsTableFilter;
