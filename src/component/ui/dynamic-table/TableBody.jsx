const TableBody = ({data, columns, rowClassName, tdClassName, emptyViewMessage, onRowClick}) => {
    if (!data?.length) {
        return (
                <tr className="ui-table-row">
                    <td
                            colSpan={columns?.length}
                            className={`ui-table-cell ${tdClassName}`}
                    >
                        {emptyViewMessage}
                    </td>
                </tr>
        );
    }

    return (
            <>
                {data.map((row, rowIndex) => (
                        <tr key={rowIndex}
                            className={`ui-table-row ${rowClassName}`}
                            onClick={() => onRowClick(row)}
                        >
                            {columns.map((column, colIndex) => {
                                return (
                                        <td
                                                key={colIndex}
                                                className={`ui-table-cell ${column.cellClass} ${tdClassName}`}
                                        >
                                            {column.CellRenderer ? column.CellRenderer(row, rowIndex) : row[column.accessor]}
                                        </td>
                                );
                            })}
                        </tr>
                ))}
            </>
    );
};

export default TableBody;
