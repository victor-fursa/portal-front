import { formatCardMask } from "@helper/format-card-mask.js";
import { formatAmount } from "@helper/format-amount.js";
import Icon from "@/*/component/ui/icon/icon.jsx";
import StatusChip from "@/*/component/ui/status-chip.jsx";
import TableColumnsStateControl from "@pages/transactions/components/table-columns-state-control.jsx";



const renderStatus = (row) => (
        <StatusChip status={row.payments_display_status_id}/>
);

export const tableColumnsConfig = (t, canRefundTransactions, transactionRefund) => ([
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
        name: t('transactions_filters_order_id'),
        accessor: 'order_id',
        id: 'order_id'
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
        id: 'details_status'
    },
    {
        name: t('trans_details_country'),
        accessor: 'country_code',
        cellClass: 'text-center',
        headerClass: 'text-center',
        id: 'details_country'
    },
    // {
    //     name: t('trans_details_method'),
    //     accessor: 'method',
    //     id: 'details_method'
    // },
    {
        name: t('trans_details_bin'),
        accessor: 'bin',
        id: 'details_bin'
    },
    {
        name: t('trans_details_bank_name'),
        accessor: 'bank_name',
        id: 'details_bank_name'
    },
    // {
    //     name: t('trans_details_arn'),
    //     accessor: 'arn',
    //     id: 'details_arn'
    // },
    {
        name: t('transaction_process'),
        headerClass: 'text-center',
        CellRenderer: (row) => <div className="date-process-inner">{row.date_process}</div>,
        cellClass: 'tr-date-process',
        id: 'process'
    },
    {
        ...(canRefundTransactions && {
            name: t('transaction_refund'),
            CellRenderer: (row) => row.payments_status_id === 100 &&
                    <div onClick={(e) => transactionRefund(e, row.id)} className="action-button">
                        <Icon name="refund" size={20} className="refund-icon"/>
                    </div>,
            cellClass: 'action-button-container',
            id: 'refund'
        })
    },
    {
        HeaderRenderer: () => <TableColumnsStateControl/>,
        headerClass: '',
        CellRenderer: () => {},
        id: 'action'

    }
]);

