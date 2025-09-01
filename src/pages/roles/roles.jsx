import "@styles/pages/members-page.scss";

import { useState } from "react";
import RolesTable from "@pages/roles/components/table/roles-table.jsx";
import RolesTableFilter from "@pages/roles/components/table/roles-table-filter.jsx";


export const Roles = () => {
    const [filters, setFilters] = useState({});

    const handleFilterApply = (filter) => {
        setFilters(filter);
    };

    return (
            <div className="members-page page-container relative">
                <div className="title-row">
                    <h1>Roles</h1>
                </div>
                <RolesTableFilter onFilterApply={handleFilterApply}/>
                <RolesTable filters={filters}/>
            </div>
    )
}
