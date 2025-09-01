const TableHeader = ({ columns, thClassName, headerClassName }) => {
    return (
            <thead className={`${headerClassName}`}>
            <tr className="ui-table-header-row">
                {columns?.map((column, index) => {
                    return (
                            <th
                                    key={index}
                                    className={`ui-table-header-cell ${thClassName}`}
                            >
                                <div  className={`${column.headerClass || ''}`}
                                >
                                    {column.HeaderRenderer ? column.HeaderRenderer(column) : column.name}
                                </div>
                            </th>
                    );
                })}
            </tr>
            </thead>
    );
};

export default TableHeader;
