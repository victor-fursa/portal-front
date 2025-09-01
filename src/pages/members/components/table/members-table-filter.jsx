import { useEffect, useRef } from "react";
import { Form, Formik } from "formik";
import SearchControl from "@/*/component/ui/search-contol/search-control.jsx";
import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import { fetchUserRoles, fetchUserStatuses } from "@slices/membersSlice.js";
import { useDispatch, useSelector } from "react-redux";
import FormSelect, { toFormSelectOptions } from "@/*/component/ui/form-contol/form-select.jsx";


const MembersTableFilter = ({onFilterApply, onInviteMember, initialFilterState}) => {
    const dispatch = useDispatch();
    const roles = useSelector((state) => state.members.roles.list);
    const statuses = useSelector((state) => state.members.statuses.list);

    useEffect(() => {
                const fetchData = async () => {
                    await dispatch(fetchUserRoles());
                    await dispatch(fetchUserStatuses());
                };
                fetchData()
            }
            , [])

    const timeoutRef = useRef(null);

    const applyFilter = (values) => {
        onFilterApply(values);
    };

    return (
            <Formik
                    initialValues={initialFilterState}
            >
                {({values, setFieldValue}) => {
                    useEffect(() => {
                        if (timeoutRef.current) clearTimeout(timeoutRef.current);

                        timeoutRef.current = setTimeout(() => {
                            applyFilter(values);
                        }, 500);

                        return () => clearTimeout(timeoutRef.current);
                    }, [values.search]);

                    useEffect(() => {
                        applyFilter(values);
                    }, [values.status]);


                    useEffect(() => {
                        applyFilter(values);
                    }, [values.role]);

                    return (
                            <Form className="" noValidate>
                                <div className="ui-filter-container members-filter-container">
                                    <div className="members-filter-left-block flex gap-4">
                                        <FormSelect label="Status"
                                                    name="status"
                                                    className=""
                                                    placeholder="Select"
                                                    includeAllOption
                                                    options={toFormSelectOptions(statuses, 'id', 'name')}/>

                                        <FormSelect label="Role"
                                                    name="role"
                                                    className=""
                                                    placeholder="Select"
                                                    includeAllOption
                                                    options={toFormSelectOptions(roles, 'value', 'name')}/>
                                    </div>
                                    <div className="members-filter-right-block flex items-center gap-4">
                                        <SearchControl name="search"/>
                                        <Button onClick={onInviteMember}
                                                className="apply-button invite-member"
                                                size={ButtonSizeEnum.M}
                                                type={ButtonTypeEnum.Primary}>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                 viewBox="0 0 20 20" fill="none">
                                                <path d="M3.33203 9.99992H16.6654M9.9987 3.33325V16.6666"
                                                      stroke="#F4F4F4" strokeWidth="1.5" strokeLinecap="round"
                                                      strokeLinejoin="round"/>
                                            </svg>
                                            Invite member
                                        </Button>
                                    </div>
                                </div>
                            </Form>
                    )
                }}
            </Formik>
    );
};
export default MembersTableFilter;
