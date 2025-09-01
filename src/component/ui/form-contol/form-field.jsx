import { Field, useField } from 'formik';

const FormField = ({
                       label,
                       name,
                       className = '',
                       placeholder,
                       isOnlyDigitsAndLetters,
                       isPriceFormat,
                       isOnlyDigits,
                       maxLength,
                       ...props
                   }) => {
    const [field, meta, { setValue }] = useField(name);

    const handleChange = (event) => {
        let { value } = event.currentTarget;
        if (name.includes('email')) {
            value = value.toLowerCase();
        } else if (isOnlyDigitsAndLetters) {
            value = value.replace(/[^A-Z0-9]+/gi, '');
        } else if (isOnlyDigits) {
            value = value.replace(/[^0-9]+/gi, '');
        } else if (isPriceFormat) {
            value = value.replace(/[^0-9.,]/g, '');
        }

        if (maxLength) {
            value = value.substring(0,parseInt(maxLength));
        }
        setValue(value);
    };

    const handleBlur = (event) => {
        if (isPriceFormat && field.value) {
            const normalizedValue = field.value.replace(',', '.');
            const parsed = parseFloat(normalizedValue);
            if (!isNaN(parsed)) {
                const formatted = parsed.toFixed(2);
                setValue(formatted);
            }
        }
        if (props.onBlur) {
            props.onBlur(event);
        }
        field.onBlur(event);
    };

    return (
            <div className={`ui-form-group form-group ${className}`}>
                {label && (
                        <label className="form-label" htmlFor={name}>
                            {label}
                        </label>
                )}
                <Field
                        type="text"
                        value={field.value}
                        name={name}
                        placeholder={placeholder}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="form-control"
                        {...props}
                />
                {meta.error && meta.touched && (
                        <div className="error-message">
                            {meta.error}
                        </div>
                )}
            </div>
    );
};

export default FormField;
