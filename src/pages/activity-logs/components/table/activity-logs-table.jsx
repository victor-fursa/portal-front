import Table from "@/*/component/ui/dynamic-table/Table.jsx";
import { useCallback, useEffect, useState } from "react";
import usePagination from "@/*/hooks/pagination.js";
import { fetchUserActivityLogs } from "@slices/membersSlice.js";
import { useDispatch, useSelector } from "react-redux";
import Loader from "@/*/component/ui/loader/Loader.jsx";
import { Pagination } from "@/*/component/table/pagination.jsx";
import TableMobile from "@/*/component/ui/dynamic-table/TableMobile.jsx";
import {
    activityLogsTableColumnsConfig
} from "@pages/activity-logs/components/table/activity-logs-table-columns-config.jsx";
import { nullifyEmptyStrings } from "@helper/object-formatter.js";
import { useTranslation } from "react-i18next";
import moment from "moment";

const INITIAL_DATE_FORMAT = "YYYY-MM-DD HH:mm:ss";

const ActivityLogsTable = ({filters}) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const members = useSelector((state) => state.members.activityLogs.list);
    const totalCount = useSelector((state) => state.members.activityLogs.total_count);

    const initialPaginator = {page: 1, limit: 10};
    const [paginator, setCurrentPaginator] = useState(initialPaginator);

    const getActivityLogs = useCallback(async (offset, limit) => {
        const reqParams = {
            ...filters,
            date_from: filters.date_from ? moment(filters.date_from).format(INITIAL_DATE_FORMAT) : null,
            date_to: filters.date_to ? moment(filters.date_to).format(INITIAL_DATE_FORMAT) : null,
        }
        const filter = nullifyEmptyStrings(reqParams);

        const response = await dispatch(fetchUserActivityLogs({offset, limit, filter}));
        return response.payload;
    }, [filters]);

    const {loading, nextPage, goToPage, prevPage, resetPagination} = usePagination({
        fetchDataFn: getActivityLogs,
        pageSize: paginator.limit,
    });


    useEffect(() => {
        resetPagination();
        setCurrentPaginator(initialPaginator);
    }, [filters]);

    return (
            <div className="table-container position-relative hide-scrollbar">
                <div className="display-lg">
                    <Table columns={activityLogsTableColumnsConfig(t)}
                           emptyViewMessage={'No activity logs data yet'}
                           data={members}/>
                </div>
                <div className="display-sm">
                    <TableMobile columns={activityLogsTableColumnsConfig(t)}
                                 emptyViewMessage={'No activity logs data yet'}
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

            </div>)

}
export default ActivityLogsTable;