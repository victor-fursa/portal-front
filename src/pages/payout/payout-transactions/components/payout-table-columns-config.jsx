import { formatCardMask } from "@helper/format-card-mask.js";
import { formatAmount } from "@helper/format-amount.js";
import TableColumnsStateControl from "@pages/transactions/components/table-columns-state-control.jsx";
import PayoutStatusChip from "@/*/component/ui/payout-status-chip.jsx";
import PayoutTableColumnsStateControl
    from "@pages/payout/payout-transactions/components/payout-table-columns-state-control.jsx";
import moment from "moment";
import PayoutTypeChip from "@/*/component/ui/payout-type-chip.jsx";



const renderStatus = (row) => (
        <PayoutStatusChip status={row.payments_display_status_id}/>
);


const renderType = (row) => (
        <PayoutTypeChip type={row.type}/>
);

const renderDate = (timestamp) => {
    return timestamp ? moment.unix(timestamp).format('YYYY-MM-DD HH:mm:ss') : null;
};

export const payoutTableColumnsConfig = (t) => ([
    {
        name: t('trans_details_transaction_id'),
        accessor: 'id',
        id: 'transaction_id',
        pinned: true,

    },
    {
        name: t('transactions_filters_merchant_id'),
        accessor: 'merchants_point_id',
        id: 'merchant_id'

    },
    {
        name: 'Mask Card',
        CellRenderer: (row) => formatCardMask(row.card_short),
        id: 'card_mask'
    },
    {
        name: t('trans_details_amount'),
        CellRenderer: (row) => formatAmount(row.amount),
        cellClass: 'text-right',
        id: 'details_amount'
    },
    {
        name: t('trans_details_currency'),
        accessor: 'currency',
        cellClass: 'text-center',
        id: 'details_currency'
    },
    {
        name: t('trans_details_status'),
        CellRenderer: (row) => renderStatus(row),
        cellClass: 'text-center',
        headerClass: 'text-center',
        id: 'details_type'
    },
    {
        name: 'Type',
        CellRenderer: (row) => renderType(row),
        cellClass: 'text-center',
        headerClass: 'text-center',
        id: 'details_status'
    },
    {
        name: t('trans_details_country'),
        accessor: 'country_code',
        cellClass: 'text-center',
        headerClass: 'text-center',
        id: 'details_country'
    },
    {
        name: t('trans_details_bank_name'),
        accessor: 'bank_name',
        id: 'details_bank_name'
    },
    {
        name: t('transaction_process'),
        headerClass: 'text-center',
        CellRenderer: (row) => <div className="date-process-inner">{renderDate(row.date_confirm)}</div>,
        cellClass: 'tr-date-process',
        id: 'process'
    },
    {
        HeaderRenderer: () => <PayoutTableColumnsStateControl/>,
        headerClass: '',
        CellRenderer: () => {},
        id: 'action'

    }
]);

