import moment from "moment";
import { USER_STATUS_COLOR_MAPPER } from "@/*/constants/members.constant.js";
import Icon from "@/*/component/ui/icon/icon.jsx";


const renderLastLogin = (lastLogin) => {
    if (lastLogin === 'Unknown') return '';
    return lastLogin;
}


const renderStatus = ({status, status_name}) => (
        <div className="member-status" style={{backgroundColor: USER_STATUS_COLOR_MAPPER[status]}}>
            {status_name}
        </div>
);
export const membersTableColumnsConfig = (editUser) => ([
    {
        name: 'Team member',
        accessor: 'name',
        id: 'user_name',
        pinned: true,

    },
    {
        name: 'Role',
        accessor: 'role',
        id: 'user_role'

    },
    {
        name: 'Last login',
        CellRenderer: (row) => renderLastLogin(row.last_success_login),

        id: 'user_login'

    },
    {
        name: 'Status',
        CellRenderer: (row) => renderStatus(row),
        cellClass: 'text-center',
        headerClass: 'text-center',
        id: 'details_status'
    },
    {
        name: "Edit user",
        headerClass: 'edit-user-header-cell',
        CellRenderer: (user) =>
                <div onClick={() => editUser(user)} className="action-button">
                    <Icon name="edit" size={20} className="primary-icon-stroke"/>
                </div>,
        cellClass: 'action-button-container',
        id: 'edit-user'
    },
]);

