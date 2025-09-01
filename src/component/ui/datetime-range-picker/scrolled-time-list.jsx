import { useEffect } from "react";

const fillArrayWithPadding = (array, paddingCount = 2, paddingValue = -1) => {
    const padding = Array.from({ length: paddingCount }, () => paddingValue);
    return [...padding, ...array, ...padding];
};

const ScrolledTimeList = ({
                              containerRef,
                              values,
                              onChange,
                              itemHeight,
                              indexRef,
                              maxValue,
                              formatValueFn = (value) => value
                          }) => {
    const valuesFitToScrollArea = fillArrayWithPadding(values);

    const handleWheel = (e) => {
        e.preventDefault();

        const direction = Math.sign(e.deltaY);
        let newIndex = indexRef.current + direction;

        newIndex = Math.max(0, Math.min(newIndex, valuesFitToScrollArea.length - 1));

        containerRef.current.scrollTo({
            top: newIndex * itemHeight,
            behavior: "smooth",
        });
        const validValues = valuesFitToScrollArea.filter((val) => val !== -1);
        const selectedValue = validValues[newIndex];

        if (selectedValue !== undefined && newIndex < maxValue) {
            indexRef.current = newIndex;
            onChange(selectedValue);
        }
    };

    useEffect(() => {
        const scrollContainer = containerRef.current;
        if (scrollContainer) {
            scrollContainer.addEventListener("wheel", handleWheel, { passive: false });
        }

        return () => {
            if (scrollContainer) {
                scrollContainer.removeEventListener("wheel", handleWheel);
            }
        };
    }, [valuesFitToScrollArea, onChange]);

    return (
            <div className="scrolled-time-container" ref={containerRef}>
                {valuesFitToScrollArea.map((value, index) => (
                        <div key={index} className="scrolled-time-item">
                            {value !== -1 ? formatValueFn(value) : ""}
                        </div>
                ))}
            </div>
    );
};

export default ScrolledTimeList;
