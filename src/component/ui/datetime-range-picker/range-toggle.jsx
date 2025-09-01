import { useEffect, useState } from "react";

const RangeToggle = ({startDate, endDate, onToggleValueChange, value}) => {
    const [active, setActive] = useState(value);

    const handleToggleChange = (toggle) => {
        setActive(toggle);
        onToggleValueChange(toggle);
    };

    useEffect(() => {setActive(value)}, [value]);

    return (
                <div  className="range-toggle-wrapper">
                    <label className="toggle-label">
                        <div className="toggle-wrapper-block"></div>
                        <div className={`active-toggle-wrapper-block ${active === 'end' ? 'enabled' : ''}`}></div>
                        <div className="datetime-input start-block" onClick={() => handleToggleChange('start')}>
                            <div className="datetime-input-title">Start Date</div>
                            <div className="datetime-input-value">{startDate}</div>
                        </div>
                        <div className="datetime-input end-block" onClick={() => handleToggleChange('end')}>
                            <div className="datetime-input-title">End Date</div>
                            <div className="datetime-input-value">{endDate}</div>
                        </div>
                    </label>
                </div>
    );
}
export default RangeToggle;