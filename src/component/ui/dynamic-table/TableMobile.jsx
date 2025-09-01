const TableMobile = ({data, columns, emptyViewMessage, children}) => {
    if (!data?.length) {
        return (
                <div className="panel">
                    <div
                            className="panel-body">
                        <div className="panel-body-line">
                            {emptyViewMessage}
                        </div>
                    </div>
                </div>
        );
    }

    return (
            <div className="ui-table-mobile">
                {data?.map((row, rowIndex) => (
                        <div key={rowIndex} className="panel">
                            <div
                                    className="panel-body"> {columns.map((column, index) => (
                                            <div className="panel-body-line"
                                                 key={index}>
                                                <div className="panel-body-line-header">{column.name}</div>
                                                <div className="panel-body-line-value"> {column.CellRenderer ? column.CellRenderer(row, rowIndex) : row[column.accessor]}</div>
                                            </div>
                                    )
                            )}
                            </div>
                            {children && typeof children === 'function' ? children(row, rowIndex) : children}
                        </div>

                ))}
            </div>
    );
};

export default TableMobile;
