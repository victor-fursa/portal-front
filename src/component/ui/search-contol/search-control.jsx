import { Field } from "formik";

const SearchControl = ({ name, placeholder = 'Search by name or email' }) => (
        <Field name={name}>
            {({ field }) => (
                    <div className="ui-search-control">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" className="ui-search-control-icon" fill="none">
                            <path d="M16.6667 16.6667L13.1694 13.1694M15 8.75C15 5.29822 12.2018 2.5 8.75 2.5C5.29822 2.5 2.5 5.29822 2.5 8.75C2.5 12.2018 5.29822 15 8.75 15C12.2018 15 15 12.2018 15 8.75Z" stroke="#919DA9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <input
                                {...field}
                                className="ui-search-control-input"
                                type="text"
                                placeholder={placeholder}
                        />
                    </div>
            )}
        </Field>
);

export default SearchControl;
