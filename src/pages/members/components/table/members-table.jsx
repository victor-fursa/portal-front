import Table from "@/*/component/ui/dynamic-table/Table.jsx";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import usePagination from "@/*/hooks/pagination.js";
import { fetchMembers } from "@slices/membersSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { membersTableColumnsConfig } from "@pages/members/components/table/members-table-columns-config.jsx";
import Loader from "@/*/component/ui/loader/Loader.jsx";
import { Pagination } from "@/*/component/table/pagination.jsx";
import TableMobile from "@/*/component/ui/dynamic-table/TableMobile.jsx";
import { nullifyEmptyStrings } from "@helper/object-formatter.js";

const MembersTable = forwardRef(({ filters, onEditUser }, ref) => {
    const dispatch = useDispatch();
    const members = useSelector((state) => state.members.members.list);
    const totalCount = useSelector((state) => state.members.members.total_count);

    const initialPaginator = {page: 1, limit: 10};
    const [paginator, setCurrentPaginator] = useState(initialPaginator);

    const getUserList = async (offset, limit) => {
        const filter = nullifyEmptyStrings(filters);
        const response = await dispatch(fetchMembers({offset, limit, filter}));

        return response.payload;
    };

    const {
        loading,
        nextPage,
        prevPage,
        goToPage,
        resetPagination
    } = usePagination({
        fetchDataFn: getUserList,
        pageSize: paginator.limit,
    });

    useImperativeHandle(ref, () => ({
        refreshData: () => {
            resetPagination();
            setCurrentPaginator(initialPaginator);
        }
    }));

    useEffect(() => {
        resetPagination();
        setCurrentPaginator(initialPaginator);
    }, [filters]);

    return (
            <div className="table-container position-relative hide-scrollbar">
                <div className="display-lg">
                    <Table columns={membersTableColumnsConfig(onEditUser)}
                           emptyViewMessage={'No members data yet'}
                           data={members}/>
                </div>
                <div className="display-sm">
                    <TableMobile columns={membersTableColumnsConfig(onEditUser)}
                                 emptyViewMessage={'No members data yet'}
                                 data={members}/>
                </div>
                <Pagination
                        setCurrentPaginator={setCurrentPaginator}
                        totalCount={totalCount}
                        paginator={paginator}
                        maxPagesToShowInitial={5}
                        nextPage={nextPage}
                        prevPage={prevPage}
                        goToPage={goToPage}
                />
                {loading &&
                        <Loader isOverlay={true} size={56}/>
                }

            </div>    );
});
MembersTable.displayName = "MembersTable";
export default MembersTable;