import {useField} from "formik";
import {noop} from "framer-motion";

export const Input = ({name, label, placeholder = '', onChange = noop}) => {
    const [{value}, { error }, {setValue, setError}] = useField(name);

    const handleChange = ({ currentTarget: { value } }) => {
        setValue(value);
        onChange({name, value})
        if (error) {
            setError(undefined);
        }
    };

    return (
        <div className={`relative flex rounded-[18px] bg-[rgba(0,_0,_0,_0.07)] pt-[19px] pr-[20px] pb-[18px] pl-[20px] items-center w-full ${error ? ' border border-red-600' : ''}`}>
            {label &&
                <label htmlFor={name}
                   className='bg-transparent h-[17px] text-gray-30 text-[12px] font-normal leading-[140%]'>
                    {label}
                </label>
            }
            <input
                onChange={handleChange}
                type="text"
                id={name}
                name={name}
                defaultValue={value}
                placeholder={placeholder}
                className='w-full bg-transparent active:bg-transparent focus:bg-transparent h-[22px] outline-none text-text-primary text-[18px] not-italic font-normal leading-[24.3px] tracking-[0.1px]'
            />
            <span className="text-red-600 absolute bottom-[-14px] left-0 text-[11px] font-normal leading-[100%] tracking-[-0.16px]">{error}</span>
        </div>
    )
}