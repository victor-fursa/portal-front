import { Field } from 'formik';
import Select from "react-select";

export const toFormSelectOptions = (options, valueAccessor, labelAccessor) => {
    return options.map((option) => ({
        value: option[valueAccessor],
        label: option[labelAccessor]
    }));
}

const FormSelect = ({
                        name,
                        options,
                        label,
                        className,
                        onChange,
                        placeholder = "Select",
                        includeAllOption = false,
                    }) => {
    const allOption = { value: '', label: 'All' };
    const extendedOptions = includeAllOption ? [allOption, ...options] : options;
    return (
            <div className={`ui-form-group form-group ${className}`}>
                {label && <label className="form-label">{label}</label>}
                <Field name={name}>
                    {({field, form}) => {
                        const selectedOption = extendedOptions.find(
                                (option) => option.value === form.values[name]
                        );

                        const handleChange = (option) => {
                            form.setFieldValue(name, option?.value);
                            if (onChange) {
                                onChange(option);
                            }
                        };

                        return (
                                <div>
                                    <Select placeholder={placeholder}
                                            options={extendedOptions}
                                            value={selectedOption || null}
                                            onChange={handleChange}
                                            onBlur={() => form.setFieldTouched(name, true)}
                                            classNamePrefix="form-select"
                                    />
                                    {form.touched[name] && form.errors[name] && (
                                            <div className="error-message">{form.errors[name]}</div>
                                    )}
                                </div>
                        );
                    }}
                </Field>
            </div>
    )
};

export default FormSelect;
