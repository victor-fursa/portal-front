import moment from "moment";

const ActivityEnum = {
    TRANSACTION_VIEW: "TRANSACTION_VIEW",
    TRANSACTION_REFUND: "TRANSACTION_REFUND",
    USER_SUCCESS_LOGIN: "USER_SUCCESS_LOGIN",
    POINT_SETTING_CHANGE: "POINT_SETTING_CHANGE",
    USER_INVITE: "USER_INVITE",
    USER_EDIT: "USER_EDIT",
    USER_BLOCK: "USER_BLOCK",
}


const renderUserName = (activityLog) => {
return (<div className="flex flex-column">
    <div className="activity-log-user-name">{activityLog.name}</div>
    <div className="activity-log-user-email">{activityLog.email}</div>
</div>)
}

const renderActivityDate = (activityLog) => {
        const timestamp = parseInt(activityLog.created_at) * 1000;
        const m = moment(timestamp);
        const datePart = m.format('MMM D, YYYY');
        const timePart = m.format('hh:mm:ss A');
        const offset = m.format('Z').replace(/:00$/, '').replace(/^(\+?)0/, '$1');
        return <div className="activity-log-date">{datePart}<br/>{timePart} (GMT{offset})</div>;
    };

const renderAdditionalInfo = (activityLog) => {
    const info = JSON.parse(activityLog.additional_info);
    if ([ActivityEnum.TRANSACTION_VIEW, ActivityEnum.TRANSACTION_REFUND].includes(activityLog.action)) {
        return <div>ID: {info?.payment?.id}</div>
    }
    if (activityLog.action === ActivityEnum.POINT_SETTING_CHANGE) {
        return <div>Point ID: {info?.updatePublicKeyRequest?.public_key_id}</div>
    }
    if ([ActivityEnum.USER_INVITE, ActivityEnum.USER_EDIT].includes(activityLog.action)) {
        return <div>Email: {info?.email}</div>
    }
    if (activityLog.action === ActivityEnum.USER_BLOCK) {
        return <div>Email: {info?.email}, Status: {info.status == 1 ? "Active" : "Blocked"}</div>
    }
    return <div></div>;
};

export const activityLogsTableColumnsConfig = (t) => ([
    {
        name: 'Date',
        CellRenderer: (row) => renderActivityDate(row),
        id: 'activity_date',
        pinned: true,

    },
    {
        name: 'User',
        CellRenderer: (row) => renderUserName(row),
        id: 'user_info'

    },
    {
        name: 'Role',
        accessor: 'role',
        id: 'user_role',
    },
    {
        name: 'Action',
        CellRenderer: (row) => t(row.action),
        id: 'activity_action',
    },
    {
        name: 'Info',
        CellRenderer: (row) => renderAdditionalInfo(row),
        id: 'activity_info',
    }
]);

