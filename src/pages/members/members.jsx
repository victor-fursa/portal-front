import MembersTable from "@pages/members/components/table/members-table.jsx";
import "@styles/pages/members-page.scss";

import MembersTableFilter from "@pages/members/components/table/members-table-filter.jsx";
import { useRef, useState } from "react";
import { EditUserModal } from "@pages/members/components/modals/edit-user-modal.jsx";


export const Members = () => {
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        role: ''
    });
    const [selectedUser, setSelectedUser] = useState(null);
    const [showEditUserModal, setShowEditUserModal] = useState(false);

    const tableRef = useRef(null);

    const handleFilterApply = (filter) => {
        setFilters(filter);
    };

    const onEditUser = (user) => {
        setSelectedUser(user);
        setShowEditUserModal(true);
    };

    const onInviteMember = () => {
        setShowEditUserModal(true);
    };

    const onHideEditUserModal = () => {
        setShowEditUserModal(false);
        setSelectedUser(null);
        if (tableRef.current) {
            tableRef.current.refreshData();
        }
    };



    return (
            <div className="members-page page-container relative">
                <div className="title-row">
                    <h1>Members</h1>
                </div>
                <MembersTableFilter initialFilterState={filters}
                                    onFilterApply={handleFilterApply}
                                    onInviteMember={onInviteMember}/>
                <MembersTable ref={tableRef}
                              filters={filters}
                              onEditUser={onEditUser}/>
                <EditUserModal showEditUserModal={showEditUserModal}
                               hideEditUserModal={() => onHideEditUserModal(false)}
                               user={selectedUser}/>
            </div>
    )
}
