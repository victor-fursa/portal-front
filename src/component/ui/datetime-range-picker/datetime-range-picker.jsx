import { useCallback, useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import TimePicker from "@/*/component/ui/datetime-range-picker/time-picker.jsx";
import moment from "moment";
import RangeToggle from "@/*/component/ui/datetime-range-picker/range-toggle.jsx";
import Button, { ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import useOutsideClick from "@/*/hooks/outsideClick.js";
import useBreakpoint from "@/*/hooks/breakpoint.js";

const DateRangeToggleEnum = {
    START: "start",
    END: "end",
}

const FORMAT_12H = "DD.MM.YYYY hh:mm A";
const DatetimeRangePicker = ({
                                 label,
                                 placeholder,
                                 className = '',
                                 startDateControlValue,
                                 endDateControlValue,
                                 onDateValueChange,
                             }) => {
    const {isMobile} = useBreakpoint();

    const [startDate, setStartDate] = useState(moment(startDateControlValue).toDate());
    const [endDate, setEndDate] = useState(moment(endDateControlValue).toDate());

    const [toggle, setToggle] = useState(DateRangeToggleEnum.START);

    const [startDateSelected, setStartDateSelected] = useState(false);
    const [endDateSelected, setEndDateSelected] = useState(false);


    const formattedStartDate = moment(startDate).format(FORMAT_12H);
    const formattedEndDate = moment(endDate).format(FORMAT_12H);
    const startDateControlFormatted = moment(startDateControlValue).format(FORMAT_12H);
    const endDateControlFormatted = moment(endDateControlValue).format(FORMAT_12H);

    const dropdownRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    useOutsideClick(dropdownRef, () => setIsOpen(false), isOpen);

    useEffect(() => {
        if (!isOpen) return;
        setStartDate(moment(startDateControlValue).toDate());
        setEndDate(moment(endDateControlValue).toDate());

    }, [endDateControlValue, startDateControlValue, isOpen]);
    useEffect(() => {
        if (isOpen) {
            setToggle(DateRangeToggleEnum.START);
            setStartDateSelected(false);
            setEndDateSelected(false);
        }

    }, [isOpen]);


    const handleDateChange = (type, date) => {
        if (type === DateRangeToggleEnum.START) {
            setStartDate(date);

            if (moment(date).isAfter(endDate)) {
                setEndDate(moment(date).add(1, 'd').toDate());
            }
            isMobile && setStartDateSelected(true);
            onToggleValueChange(DateRangeToggleEnum.END);

        } else if (type === DateRangeToggleEnum.END) {
            isMobile ? setEndDateSelected(true) : setEndDate(date);
        }
    };

    const getDateTimeFormat = (date, time) => {
        return moment(date)
                .set({
                    hour: moment(time).hour(),
                    minute: moment(time).minute(),
                }).toDate();
    }

    const handleTimeChange = useCallback((type, time) => {
        if (type === DateRangeToggleEnum.START) {
            const datetime = getDateTimeFormat(startDate, time);
            setStartDate(datetime);
        } else if (type === DateRangeToggleEnum.END) {
            const datetime = getDateTimeFormat(endDate, time);
            setEndDate(datetime);
        }
    }, []);


    const onToggleValueChange = (value) => {
        setToggle(value);
        if (isMobile) {
            setStartDateSelected(false);
            setEndDateSelected(false);
        }
    }

    const setDate = () => {
        if (onDateValueChange) onDateValueChange({startDate, endDate});
        setIsOpen(false);
    };
    return (
            <div className={`ui-form-group form-group datetime-range-picker-control ${className}`}>
                <label className="form-label">{label}</label>

                <div className="dropdown-select dropdown-select-multiple" ref={dropdownRef}>
                    <div className="dropdown">
                        <button
                                className="form-select form-control form-control-lg"
                                type="button"
                                onClick={() => setIsOpen(!isOpen)}
                        >
                            <div className="dropdown-inner">
                                {startDateControlValue && endDateControlValue ? (
                                        <>
                                            <span className="text-nowrap">{startDateControlFormatted}</span> — <span className="text-nowrap">{endDateControlFormatted}</span>
                                        </>
                                ) : (
                                        placeholder
                                )}
                            </div>
                        </button>
                        {isOpen && (
                                <div className="dropdown-menu-app datetime-range-picker-dropdown-content">
                                    <div className="datepicker-wrapper">
                                        <RangeToggle
                                                value={toggle}
                                                startDate={formattedStartDate}
                                                endDate={formattedEndDate}
                                                onToggleValueChange={onToggleValueChange}
                                        />
                                        <div className={`datetime-range-picker ${toggle === DateRangeToggleEnum.START ? '' : 'visually-hidden'}`}>
                                            <div className={`${!isMobile || (isMobile && !startDateSelected) ? '' : 'visually-hidden'}`}>
                                                <DatePicker
                                                        selected={startDate}
                                                        onChange={(date) => handleDateChange(DateRangeToggleEnum.START, date)}
                                                        selectsStart
                                                        startDate={startDate}
                                                        endDate={endDate}
                                                        maxDate={moment().toDate()}
                                                        inline
                                                />
                                            </div>

                                            <div className={`${!isMobile || (isMobile && startDateSelected) ? 'd-flex flex-column w-100 justify-content-center' : 'visually-hidden'}`}>
                                                <a className="back-to-set-date"
                                                   onClick={() => setStartDateSelected(false)}>
                                                    ↩ Back to Calendar View
                                                </a>

                                                <TimePicker value={startDate}
                                                            onTimeChange={(time) => handleTimeChange(DateRangeToggleEnum.START, time)}
                                                />
                                            </div>
                                        </div>

                                        <div className={`datetime-range-picker ${toggle === DateRangeToggleEnum.END ? '' : 'visually-hidden'}`}>
                                            <div className={`${!isMobile || (isMobile && !endDateSelected) ? '' : 'visually-hidden'}`}>

                                                <DatePicker
                                                        selected={endDate}
                                                        onChange={(date) => handleDateChange(DateRangeToggleEnum.END, date)}
                                                        selectsEnd
                                                        startDate={startDate}
                                                        endDate={endDate}
                                                        minDate={startDate}
                                                        maxDate={moment().add(1, 'days').toDate()}
                                                        inline
                                                />
                                            </div>
                                            <div className={`${!isMobile || (isMobile && endDateSelected) ? 'd-flex flex-column w-100 justify-content-center' : 'visually-hidden'}`}>

                                                <>
                                                    <a className="back-to-set-date"
                                                       onClick={() => setEndDateSelected(false)}>
                                                        ↩ Back to Calendar View
                                                    </a>

                                                    <TimePicker value={endDate}
                                                                onTimeChange={(time) => handleTimeChange(DateRangeToggleEnum.END, time)}
                                                    />
                                                </>
                                            </div>
                                        </div>
                                        <Button type={ButtonTypeEnum.Primary}
                                                onClick={setDate}
                                                className="set-date-btn">
                                            Set
                                        </Button>
                                    </div>
                                </div>
                        )}
                    </div>
                </div>
            </div>
    );
};

export default DatetimeRangePicker;
