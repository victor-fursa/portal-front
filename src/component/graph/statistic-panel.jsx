import "@styles/statistic-panel.scss";

export const StatisticPanel = ({
         name,
         image,
         amount,
         success,
         total,
         currency,
         children
   }) => {

    const currencyIcon = (currency) => {
        const currencySymbols = {
            'USD': '$',
            'EUR': '€',
            'GBP': '£',
            'JPY': '¥',
            'AUD': 'A$',
            'CAD': 'C$',
            'CHF': 'Fr',
            'CNY': '¥',
            'SEK': 'kr',
            'NZD': 'NZ$',
            'NOK': 'kr',
            'AZN': '₼',
            'UAH': '₴',
            'PLN': 'zł',
            'INR': '₹',
        };


        return currencySymbols[currency] ?? '';
    }

    const formatNumber = (number) => {
        if (!number) {
            number = 0;
        }
        return new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 2,  // Ensure two decimal places
            maximumFractionDigits: 2,  // Limit to two decimal places
            useGrouping: true,         // Enable grouping
        }).format(number).replace(/,/g, ' ');
    }

    return (
        <div className="panel-info">
            <div className="panel-head">
                <div className="panel-head-image">
                    {image ? <img src={'/icons/' + image + '.svg'} alt={image}/> : ''}
                </div>
                <div className="panel-head-name">{name}</div>
            </div>
            <div className="panel-body  d-flex align-items-center justify-content-between">
                {currencyIcon(currency)} {formatNumber(amount)}
                {children}
            </div>
            <div className="panel-footer d-flex align-items-center">
                {total
                    ? <span>{success} / {total} total</span>
                    : <span>{success} transactions</span>
                }
            </div>
        </div>
    );
};
