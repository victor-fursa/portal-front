import { useEffect, useRef } from "react";
import { Form, Formik } from "formik";
import { deleteEmptyProps } from "@helper/object-formatter.js";
import SearchControl from "@/*/component/ui/search-contol/search-control.jsx";
import { fetchUserRoles } from "@slices/membersSlice.js";
import { useDispatch } from "react-redux";


const RolesTableFilter = ({onFilterApply}) => {
    const dispatch = useDispatch();

    useEffect(() => {
                const fetchData = async () => {
                    await dispatch(fetchUserRoles())
                };
                fetchData()
            }
            , [])

    const timeoutRef = useRef(null);
    const initialFilterState = () => ({
        search: '',
    });


    const applyFilter = (values) => {
        const copy = {...values};
        deleteEmptyProps(copy);
        onFilterApply(copy);
    };

    return (
            <Formik
                    initialValues={initialFilterState()}
            >
                {({values}) => {
                    useEffect(() => {
                        if (timeoutRef.current) clearTimeout(timeoutRef.current);

                        timeoutRef.current = setTimeout(() => {
                            applyFilter(values);
                        }, 500);

                        return () => clearTimeout(timeoutRef.current);
                    }, [values.search]);

                    return (
                            <Form className="" noValidate>
                                <div className="ui-filter-container roles-filter-container">
                                    <SearchControl name="search"/>
                                </div>
                            </Form>
                    )
                }}
            </Formik>
    );
};
export default RolesTableFilter;
