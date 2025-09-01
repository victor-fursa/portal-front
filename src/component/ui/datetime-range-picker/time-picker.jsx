import moment from "moment";
import ScrolledTimeList from "@/*/component/ui/datetime-range-picker/scrolled-time-list.jsx";
import { useEffect, useRef, useState } from "react";

const TimePicker = ({ onTimeChange, value }) => {
    const now = moment(value);
    const initialHours = now.hours() % 12 || 12;
    const initialMinutes = now.minutes();
    const initialMeridian = now.hours() >= 12 ? "PM" : "AM";

    const [hours, setHours] = useState(initialHours);
    const [minutes, setMinutes] = useState(initialMinutes);
    const [meridian, setMeridian] = useState(initialMeridian);

    const hourRef = useRef(null);
    const minuteRef = useRef(null);
    const meridianRef = useRef(null);

    const itemHeight = 34;

    const hoursArray = Array.from({ length: 12 }, (_, i) => i + 1);
    const minutesArray = Array.from({ length: 60 }, (_, i) => i);
    const meridianArray = ["AM", "PM"];

    const hoursIndexRef = useRef(hoursArray.findIndex(hour => hour === hours));
    const minutesIndexRef = useRef(minutesArray.findIndex(minute => minute === minutes));
    const meridianIndexRef = useRef(meridianArray.findIndex(value => value === meridian));

    useEffect(() => {
        if (hourRef.current) {
            hourRef.current.scrollTo({
                top: hoursIndexRef.current * itemHeight,
                behavior: "smooth",
            });
        }
        if (minuteRef.current) {
            minuteRef.current.scrollTo({
                top: minutesIndexRef.current * itemHeight,
                behavior: "smooth",
            });
        }
        if (meridianRef.current) {
            meridianRef.current.scrollTo({
                top: meridianIndexRef.current * itemHeight,
                behavior: "smooth",
            });
        }
    }, []);

    useEffect(() => {
        const formattedTime = moment({
            hour: meridian === "PM" ? hours % 12 + 12 : hours % 12,
            minute: minutes,
        });

        if (onTimeChange) {
            onTimeChange(formattedTime);
        }
    }, [hours, minutes, meridian]);

    return (
            <div className="time-picker">
                <ScrolledTimeList
                        containerRef={hourRef}
                        values={hoursArray}
                        onChange={setHours}
                        itemHeight={itemHeight}
                        indexRef={hoursIndexRef}
                        maxValue={12}
                />
                <ScrolledTimeList
                        containerRef={minuteRef}
                        values={minutesArray}
                        onChange={setMinutes}
                        itemHeight={itemHeight}
                        indexRef={minutesIndexRef}
                        formatValueFn={(minute) => minute === "" ? minute : minute.toString().padStart(2, "0")}
                        maxValue={60}
                />
                <ScrolledTimeList
                        containerRef={meridianRef}
                        values={meridianArray}
                        onChange={setMeridian}
                        itemHeight={itemHeight}
                        indexRef={meridianIndexRef}
                        maxValue={2}
                />
                <div className="selected-time-highlight"></div>
            </div>
    );
};

export default TimePicker;
