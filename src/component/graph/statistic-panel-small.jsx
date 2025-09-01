import "@styles/statistic-panel.scss";

export const StatisticPanelSmall = ({
                                        name,
                                        image,
                                        success,
                                        total,
                                        className,
                                        children,
                                    }) => {


    return (
            <div className={`panel-info ${className}`}>
                <div className="panel-head panel-head-small">
                    <div className="panel-head-image">
                        {image ? <img src={'/icons/' + image + '.svg'} alt={image}/> : ''}
                    </div>
                    <div className="panel-head-name">{name}</div>
                    <div className="panel-head-value d-flex align-items-center">
                        {total
                                ? <span>{success} / {total}</span>
                                : <span>{success}</span>
                        }
                        {children}
                    </div>
                </div>
            </div>
    );
};
