
export const config = {
    "languages": [
        "uk_UA",
        "en_US"
    ],
    "colours": {
        "color_dashboard_general": "#0097A",
        "color_dashboard_conversion": "#F842A4",
        "color_dashboard_receipt": "#477BFF",
        "color_enabled": "#32A43E",
        "color_enabled_background": "#C9F5CE",
        "color_disabled": "#FF5E5B",
        "color_disabled_background": "#f7d5d5"
    },
    "transaction_payment_statuses": [
        {
            "code": 0,
            "name": "All",
            "colour": "#F59E0B",
            "background": "#FEF5D0"
        },
        {
            "code": 100,
            "name": "Successful",
            "colour": "#32A43E",
            "background": "#C9F5CE"
        },
        {
            "code": 1,
            "name": "In progress",
            "colour": "#F59E0B",
            "background": "#FEF5D0"
        },
        {
            "code": 2,
            "name": "Failed",
            "colour": "#FF5E5B",
            "background": "#f7d5d5"
        },
        {
            "code": 6,
            "name": "Refund",
            "colour": "#FFA500",
            "background": "#fcebca"
        },
        {
            "code": 37,
            "name": "Payment without 3DS",
            "colour": "#FF5E5B",
            "background": "#f7d5d5"
        },
        {
            "code": 45,
            "name": "Fraud",
            "colour": "#FF5E5B",
            "background": "#f7d5d5"
        },
        {
            "code": 63,
            "name": "Chargeback",
            "colour": "#FFA500",
            "background": "#fcebca"
        },
        {
            "code": 4,
            "name": "Not successful",
            "colour": "#FF5E5B",
            "background": "#f7d5d5"
        },
        {
            "code": 9,
            "name": "3DS verification needed",
            "colour": "#F59E0B",
            "background": "#FEF5D0"
        },
        {
            "code": 25,
            "name": "Amount successfully blocked on payers account",
            "colour": "#F59E0B",
            "background": "#FEF5D0"
        },
        {
            "code": 35,
            "name": "Payer credentials needed",
            "colour": "#F59E0B",
            "background": "#FEF5D0"
        },
        {
            "code": 36,
            "name": "Confirmation time exceeded",
            "colour": "#FF5E5B",
            "background": "#f7d5d5"
        },
        {
            "code": 38,
            "name": "Manual payment confirmation needed",
            "colour": "#F59E0B",
            "background": "#FEF5D0"
        },
        {
            "code": 49,
            "name": "Payment confirmation needed",
            "colour": "#F59E0B",
            "background": "#FEF5D0"
        },
        {
            "code": 40,
            "name": "Card not exists",
            "colour": "#FF5E5B",
            "background": "#f7d5d5"
        },
        {
            "code": 52,
            "name": "Not successful payment",
            "colour": "#FF5E5B",
            "background": "#f7d5d5"
        }
    ],
    "transaction_fields": [
        {
            "id": 1,
            "name": "id"
        },
        {
            "id": 2,
            "name": "merchants_point_id"
        },
        {
            "id": 3,
            "name": "card_short"
        },
        {
            "id": 4,
            "name": "amount"
        },
        {
            "id": 5,
            "name": "currency"
        },
        {
            "id": 6,
            "name": "order_id"
        },
        {
            "id": 7,
            "name": "date_create"
        },
        {
            "id": 8,
            "name": "date_confirm"
        },
        {
            "id": 10,
            "name": "date_cancel"
        },
        {
            "id": 12,
            "name": "payments_status_id"
        },
        {
            "id": 13,
            "name": "payment_method"
        }
    ]
}

export const pie_colours = [
    "#F2D56C","#9DEA91","#7EE7E7","#36C7C6","#4896FE","#887CFD","#5347CE","#EA45E3","#EA454F", "#FFA500"
]