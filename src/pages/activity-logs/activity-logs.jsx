import "@styles/pages/activity-log-page.scss";

import { useMemo, useState } from "react";
import ActivityLogsTableFilter from "@pages/activity-logs/components/table/activity-logs-table-filter.jsx";
import ActivityLogsTable from "@pages/activity-logs/components/table/activity-logs-table.jsx";
import moment from "moment";


export const ActivityLogs = () => {
    const oneMonthAgo = useMemo(() => moment().subtract(1, 'month').startOf('day'), []);
    const today = useMemo(() => moment().startOf('day'), []);

    const [filters, setFilters] = useState({
        date_from: oneMonthAgo.toDate(),
        date_to: today.toDate(),
        role: '',
        user_id: '',
    });

    const handleFilterApply = (filter) => {
        setFilters(filter);
    };

    return (
            <div className="members-page page-container relative">
                <div className="title-row">
                    <h1>Activity log</h1>
                </div>
                <ActivityLogsTableFilter onFilterApply={handleFilterApply} initialFilterState={filters}/>
                <ActivityLogsTable filters={filters}/>
            </div>
    )
}
