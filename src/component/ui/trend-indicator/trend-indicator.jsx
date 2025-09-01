import '@styles/ui-components/trend-indicator.scss';

const TrendIndicator = ({ previousValue, currentValue }) => {
    const prev = Number(previousValue);
    const current = Number(currentValue);

    if (!current && !prev) return null;

    let percentageChange = 0;


    if (prev === 0) {
        percentageChange = current !== 0 ? 100 : 0;
    } else {
        percentageChange = ((current - prev) / Math.abs(prev)) * 100;
    }

    const isPositive = percentageChange > 0;

    return (
            <div className={`trend-indicator ${isPositive ? 'positive' : 'negative'}`}>
                <span className="arrow">{isPositive ? "▲" : "▼"}</span>
                {percentageChange !== 0 && (
                        <span className="percentage">{Math.abs(percentageChange).toFixed(1)}%</span>
                )}
            </div>
    );
};

export default TrendIndicator;
