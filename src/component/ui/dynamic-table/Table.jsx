import TableHeader from "@/*/component/ui/dynamic-table/TableHeader.jsx";
import TableBody from "@/*/component/ui/dynamic-table/TableBody.jsx";
import { useEffect, useRef, useState } from "react";

const Table = ({
                   columns,
                   data,
                   loading,
                   headerClassName = '',
                   rowClassName = '',
                   tdClassName = '',
                   thClassName = '',
                   emptyViewMessage,
                   onRowClick = () => {}
               }) => {
    const tableContainerRef = useRef(null);
    const [isOverflowing, setIsOverflowing] = useState(false);


    useEffect(() => {
        const checkOverflow = () => {
            if (tableContainerRef.current) {
                const container = tableContainerRef.current;
                setIsOverflowing(container.scrollWidth > container.clientWidth);
            }
        };

        checkOverflow();

        window.addEventListener('resize', checkOverflow);

        return () => {
            window.removeEventListener('resize', checkOverflow);
        };
    }, []);

    return (
            <div ref={tableContainerRef}
                 className={isOverflowing ? "overflow-x-auto" : ""}>
                <table className="ui-table">
                    <TableHeader
                            columns={columns}
                            thClassName={thClassName}
                            headerClassName={headerClassName}
                    />
                    <tbody>
                    <TableBody
                            data={data}
                            columns={columns}
                            rowClassName={rowClassName}
                            tdClassName={tdClassName}
                            onRowClick={onRowClick}
                            emptyViewMessage={emptyViewMessage}
                    />
                    </tbody>
                </table>
                {/*<OverlayLoader loading={loading} />*/}
            </div>
    );
};

export default Table;
