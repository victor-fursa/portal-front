import {CodeSourceEnum} from "@pages/documentation/constants/common";

export const documentation = [
    {
        id: "1",
        title: "Overview",
        tableData: {
            headers: ['HTTP-method', 'POST'],
            content: [
                ["URL", "https://api.psp.com/acquiring"],
            ]
        }
    },
    {
        id: "2",
        title: "Release notes",
        tableData: {
            headers: ['Version', 'Description'],
            content: [
                ["1.9", "Added methods for writing off funds from a card to an account \n - <span class='key'>debit</span>\n - <span class='key'>debit_apple_pay</span>\n - <span class='key'>debit_google_pay</span>"],
                ["2.0", "Added method for debiting GooglePay funds\n Added GooglePayToken structure\n Added error 66 to the error directory"],
                ["2.1", 'Added the "Details" structure with the required parameter "account"'],
                ["2.2", 'Added a method for debiting funds from a mobile account'],
                ["2.3", 'Added method for writing off Masterpass funds \n Added <b class="font-bold">"lang"</b> parameter'],
                ["2.4", 'Added GooglePayTokenDirect structure \n Added methods for writing off funds \n - <span class=\'key\'>purchase_google_pay_direct</span>'],
                ["2.5", 'Added ApplePayTokenDirect structure \nAdded methods for writing off funds \n - <span class=\'key\'>purchase_apple_pay_direct</span>'],
                ["2.6", 'Added methods for writing off funds \n - <span class=\'key\'>auth_apple_pay_direct</span>\n - <span class=\'key\'>auth_google_pay_direct</span>'],
                ["2.7", 'Removed "Secure" structure Removed parameter "paRes" \n The "card_token" parameter has been moved to the "Card" structure and renamed to "token" \n Added card tokenization service'],
                ["2.8", 'Added payment schemes'],
                ["2.9", 'Changed test authorization data'],
                ["3.0", 'Added methods for obtaining information by card number: card_information'],
                ["3.1", 'Added SamsungPayToken structure Added SamsungPayTokenDirect structure \n Added methods for writing off funds: \n - <span class=\'key\'>purchase_samsung_pay</span> \n - <span class=\'key\'>auth_samsung_pay</span> \n - <span class=\'key\'>debit_samsung_pay</span> \n - <span class=\'key\'>purchase_samsung_pay_direct</span> \n - <span class=\'key\'>auth_samsung_pay_direct</span> \n - <span class=\'key\'>debit_samsung_pay_direct</span> \n'],
                ["3.2", 'Added method for fund debiting: \n - <span class=\'key\'>purchase_blik</span>'],
                ["3.3", 'A new type of encryption and request signature ("plain") has been added'],
                ["3.4", 'A cancellation flow for a payment or pre-authorization has been added using the cancel method.'],
            ]
        }
    },
    {
        id: "3",
        title: "General request structure",
        options: [
            {
                id: "3.1",
                subTitle: "Request structure with Encryption and Signature",
                tableData: {
                    headers: ['Parameter', 'Type', 'Structure', 'Description'],
                    content: [
                        ['merchant_point_id', 'integer', '', "Identifier of the merchant's payment acceptance point"],
                        ['method', 'string', '', 'Name of the specific method to be executed'],
                        ['info', 'string', 'Data', 'The "Data" structure of a specific method as a JSON string, encrypted using the generated symmetric key and encoded in BASE64.'],
                        ['key', 'string', 'Key', 'The "Key" structure as a JSON string, encrypted using the PSP public RSA key and encoded in BASE64.'],
                        ['sign', 'string', 'Data', 'The "Data" structure of a specific method in the form of a JSON string, signed using the private RSA key of the Merchant payment receiving point and encoded in BASE64.'],
                        ['lang', 'string', '', 'Short code of the language in which the page will be rendered. Available values ru, en, ua'],
                    ]
                },
                codeData: [
                    {
                        codeSource:CodeSourceEnum.Request,
                        text: "Example of the general structure with encryption and signature.",
                        content: {
                            "merchant_point_id": 1000,
                            "method": "methodName",
                            "info": "DKHBDSKBKBD734rDSDSDAD",
                            "key": "uN1p1QmM2YTN3blJqTVVWZldCOStKRlJ",
                            "sign": "HKkuj8HKhKBD7jlGJ6fhgfGJyy3",
                            "lang": "en"
                        }
                    }
                ]
            },
            {
                id: "3.2",
                subTitle: 'Request structure with "Plain" Signature',
                tableData: {
                    headers: ['Parameter', 'Type', 'Structure', 'Description'],
                    content: [
                        ['merchant_point_id', 'integer', '', "Merchant payment acceptance point identifier."],
                        ['method', 'string', '', 'The name of the specific method to be executed.'],
                        ['protocol', 'string', '', 'A parameter responsible for the type of encryption and signature of the request. The parameter must be set to "plain".'],
                        ['info', 'json', 'Data', 'The "Data" structure of the specific method in JSON format.'],
                        ['key', 'string', '', "The code phrase issued during the registration of the merchant's payment acceptance point."],
                        ['lang', 'string', '', 'The short language code in which the page will be displayed. Available values: ru, en, ua.'],
                    ]
                },
                codeData: [
                    {
                        codeSource:CodeSourceEnum.Request,
                        text: 'Example of the general request structure using a "plain" signature:',
                        content: {
                            "merchant_point_id": 1000,
                            "method": "methodName",
                            "protocol": "plain",
                            "info": "Data",
                            "key": "uN1p1QmM2YTN3blJqTVVWZldCOStKRlJ",
                            "lang": "en"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "4",
        title: "General response structure",
        description: "If the incoming data contains an error (<span class='key'>merchant_point_id</span>, <span class='key'>sign</span>, <span class='key'>key</span>, or <span class='key'>info</span>), an HTTP status code of 400 will be returned. The response body may include a JSON structure with an explanation of the error (the “Info” structure).",
        options: [
            {
                id: "4.1",
                subTitle: "Response structure with Encryption and Signature",
                tableData: {
                    headers: ['Parameter', 'Type', 'Structure', 'Description'],
                    content: [
                        ['merchant_point_id', 'integer', '', "Merchant payment acceptance point identifier."],
                        ['info', 'string', 'Info', 'The “Info” structure of the specific method in the form of a JSON string, encrypted with the generated symmetric key and encoded in BASE64.'],
                        ['key', 'string', 'Key', 'The “Key” structure in the form of a JSON string, encrypted with the merchant\'s payment point public RSA key and encoded in BASE64.'],
                        ['sign', 'string', '', 'The “Info” structure of a specific method in the form of a JSON string, signed with the private RSA key of the PSP and encoded in BASE64.'],
                    ]
                },
                codeData: [
                    {
                        codeSource:CodeSourceEnum.Response,
                        text: "Example of the general response structure with encryption and signature:",
                        content: {
                            "merchant_point_id": 1000,
                            "info": "DKHBDSKBKBD734rDSDSDAD",
                            "key": "uN1p1QmM2YTN3blJqTVVWZldCOStKRlJ",
                            "sign": "HKkuj8HKhKBD7jlGJ6fhgfGJyy3",
                        }
                    }
                ]
            },
            {
                id: "4.2",
                subTitle: "Response structure with \"Plain\" signature",
                tableData: {
                    headers: ['Parameter', 'Type', 'Structure', 'Description'],
                    content: [
                        ['merchant_point_id', 'integer', '', "Merchant payment point identifier"],
                        ['protocol', 'string', '', 'The parameter responsible for the type of encryption and signature of the request. The parameter must be equal to “plain”.'],
                        ['info', 'json', 'Info', 'The structure “Info” of a specific method in the form of a JSON string.'],
                        ['sign', 'string', '', 'The structure “Info” of a specific method in the form of a JSON string, recursively sorted by keys in ascending order, signed using the private RSA key of the PSP, and encoded in BASE64.'],
                    ]
                },
                codeData: [
                    {
                        codeSource:CodeSourceEnum.Response,
                        text: "Example of the general response structure with a “plain” signature:",
                        content: {
                            "merchant_point_id": 1000,
                            "protocol": "plain",
                            "info": "Info",
                            "sign": "HKkuj8HKhKBD7jlGJ6fhgfGJyy3",
                        }
                    }
                ]
            }
        ]
    },
    {
        id: "5",
        title: "\"Info\" structure for Error response",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['status', 'integer', "Digital error code that occurred when executing a specific method"],
                ['final', 'integer', 'Digital code for the fatality of an error that occurred when executing a specific method\n 0 – payment has non-final status\n 1 – payment has final status'],
                ['desc', 'string', 'Description of the error that occurred when executing a specific method'],
            ]
        },
        codeData: [
            {
                codeSource:CodeSourceEnum.Response,
                text: "Example of a general response structure:",
                content: {
                    "status": 1,
                    "final": 1,
                    "desc": 'Payment could not be processed.',
                }
            }
        ]
    },
    {
        id: "6",
        title: "Structure: Key",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['iv', 'string', "A non-zero initialization vector that was used to encrypt the “Info” structure of a particular method, encoded in BASE64"],
                ['key', 'string', 'The generated symmetric key that was used to encrypt the “Info” structure of a particular method, encoded in BASE64'],
            ]
        },
        codeData: [
            {
                text: "Example of a general structure:",
                content: {
                    "iv": 'FA0MXBGck16RkZtNTlDOWE0OWFtQ',
                    "key": 'T02k1oxEsxjEhkCvxhBhwgahnwr7',
                }
            }
        ]
    },
    {
        id: "7",
        title: "Structure: ApplePayToken",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['paymentData', 'json', "An object containing encrypted payment data"],
                ['paymentMethod', 'json', "An object containing information about the card used in the transaction"],
                ['transactionIdentifier', 'string', "Unique identifier of the payment"],
            ]
        },
        codeData: [
            {
                text: "Example of a general structure:",
                content: {
                    paymentData: {
                        version: "EC_vl",
                        data: "6zytphGltrSHa......r9KUilVTiE3fHGRIvH1Uu4=",
                        signature: "MIAGCSqGSIb3......2BxTSAAAAAAAAA==",
                        header: {
                            "ephemeralPublicKey": "MFkwEwYHK.....E2N0ew21ODkkJ5SWQ==",
                            "publicKeyHash": "QJ6nAtw......GU2jnnca77o+4=",
                            "transactionId": "7478f56935e1d87090999e83bd67d924",
                        },
                    },
                    paymentMethod: {
                        displayName: "MasterCard 0000",
                        network: "MasterCard",
                        type: "credit",
                    },
                    transactionIdentifier: "747878399778B01FA2FB870999E83BD67D924",
                }
            }
        ],
    },
    {
        id: "8",
        title: "Structure: ApplePayTokenDirect",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['applicationPrimaryAccountNumber', 'string', "Account number for the specific card used for this transaction"],
                ['applicationExpirationDate', 'string', "Card expiration date in YYMMDD format"],
                ['currencyCode', 'string', "Payment currency (EUR)"],
                ['transactionAmount', 'decimal (11.2)', "Payment amount"],
                ['cardholderName', 'string', "Cardholder Name"],
                ['deviceManufacturerIdentifier', 'string', "Device manufacturer ID in hex2adecimal format"],
                ['paymentDataType', 'string', "3DSecure"],
                ['paymentData', 'json', "Detailed payment information"],
            ]
        },
        codeData: [
            {
                text: "Example of a general structure:",
                content: {
                    applicationPrimaryAccountNumber: '',
                    applicationExpirationDate: "EC_vl",
                    currencyCode: "6zytphGltrSHa. r9KUilVTiE3fHGRlvH1Uu4=",
                    transactionAmount: "MIAGCSqGSIb3 2ВxТSАAAAAAAAA==",
                    cardholderName: "***************",
                    deviceManufacturerIdentifier: "4MFkwEwYHK 210DkkJ5SWQ = ",
                    paymentDataType: "QJ6nAtw GU2jnnca77o+4=",
                    paymentData: {
                        onlinePaymentCryptogram: "MasterCard 0000",
                        eciIndicator: "MasterCard"
                    }
                }
            }
        ],
    },
    {
        id: "9",
        title: "Structure: GooglePayToken",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['apiVersionMinor', 'integer', "Additional API version. The value must match the value specified in the PaymentDataRequest"],
                ['apiVersion', 'integer', "Main API version. The value must match the value specified in the PaymentDataRequest"],
                ['paymentMethodData', 'json', "Information about the selected payment method"],
                ['protocolVersion', 'string', "Defines the data encryption and signing scheme used to create the message."],
                ['signature', 'string', "Checks whether Google is the sender of the message. Created with an intermediate key using Base64 encoding and the ECDSA algorithm."],
                ['intermediateSigningKey', 'string', "A JSON object containing the intermediate Google signing key with the values signedKey, keyValue, keyExpiration, and signatures."],
                ['signedMessage', 'string', "A serialized JSON string containing encryptedMessage, ephemeralPublicKey and tag."],
            ],
        },
        afterTableText: "<p>A more detailed description of the structure fields can be found at <a href='https://developers.google.com/pay/api/web/reference/response-objects#PaymentData'>link</a></p>",
        codeData: [
            {
                text: "Example of a general structure:",
                content: {
                    apiVersionMinor: 0,
                    apiVersion: 2,
                    paymentMethodData: {
                        description: 'Mastercard **** 6944',
                        tokenizationData: {
                            type: "PAYMENT_GATEWAY",
                            token: {
                                signature: "MEYCIQCbw3..teFzk6+bkOV9Fhr",
                                intermediateSigningKey: {
                                    signedKey: {
                                        keyValue: "MFkwEwYHKo....Z8NdLOKZQ",
                                        keyExpiration: "1618861462000"
                                    },
                                    signatures: [
                                        "MEUCIQCFl.....JTEUWrk901|u003d"
                                    ],
                                },
                                protocolVersion: "ECv2",
                                signedMessage: {
                                    encryptedMessage: "fIAEF2......67TPqogQ",
                                    ephemeralPublicKey: "BP42vKfc..PSvISCgc",
                                    tag: "WxEgITY......VrRo"
                                },
                            },
                        },
                        type: "CARD",
                        info: {
                            "cardNetwork": "MASTERCARD",
                            "cardDetails": "6944"
                        }
                    }
                }
            }
        ],
    },
    {
        id: "10",
        title: "Structure: GooglePayTokenDirect",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['gatewayMerchantId', 'string', "Unique seller identifier"],
                ['messageExpiration', 'string', "Message expiration date and time"],
                ['messageId', 'string', "A unique identifier that allows you to find a message if it is canceled or postponed to a later date"],
                ['paymentMethod', 'string', "Payment details"],
                ['paymentMethodDetails', 'json', "Payment details"],
                ['expirationYear', 'string', "Payment data type"],
                ['expirationMonth', 'string', "Four-digit card expiration year"],
                ['pan', 'string', "Bank account number from which payment is made"],
                ['authMethod', 'string', "Card transaction authentication method"],
                ['eciIndicator', 'string', "Not always present. Used only if the card belongs to the Visa payment system. This value must be passed in the payment authorization request"],
                ['cryptogram', 'string', "Cryptogram 3-D Secure"],
            ],
        },
        afterTableText: `
            <p>A more detailed description of the structure fields is available at the following <a href='https://developers.google.com/pay/api/web/guides/resources/payment-data-cryptography?hl=ru'>link</a></p>
            <br/>
            <p>It is recommended to set the <span class="key">“authMethod”</span> to <b  class="font-bold">“PAN_ONLY”</b>. If <b  class="font-bold">“CRYPTOGRAM_3DS”</b> is used, the transaction is considered to have been processed without 3D Secure authentication.</p>
        `,
        codeData: [
            {
                text: "Example of a general structure:",
                content: {
                    gatewayMerchantId: "BC0000000000AV",
                    messageExpiration: "1609408468250",
                    messageId: "AH2EjtcpvBHsag5...LF",
                    paymentMethod: "CARD",
                    paymentMethodDetails: {
                        expirationYear: 2010,
                        expirationMonth: 6,
                        pan: "****************",
                        authMethod: "CRYPTOGRAM_3DS",
                        eciIndicator: "82",
                        cryptogram: "AOmAS\\\/9mqG3nAA0g47btGgADFA=="
                    }
                }
            }
        ],
    },
    {
        id: "11",
        title: "Structure: SamsungPayToken",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['method', 'string', "Card transaction authentication method. If Network Token mode is used - optional"],
                ['paymentCredential', 'json', "Payment details"],
                ['paymentInfo', 'json', "Information about the selected payment method and payer"],
            ],
        },
        afterTableText: "<p>A more detailed description of the structure fields is available at the following <a href='https://developer.samsung.com/internet/android/web-payments-integration-guide.html'>link</a></p>",
        codeData: [
            {
                text: "Example of a general structure:",
                content: {
                    method: "3DS",
                    paymentCredential: {
                        type: "S",
                        version: "100",
                        data: "D57oNYr3g.........sL1veNbG9pVg"
                    },
                    paymentInfo: {
                        card_last4digits: "****",
                        cardBrand: "mastercard",
                        orderNumber: "1233123",
                        billingAddress: {
                            country: "USA",
                            addressLine: [
                                "Chhccy"
                            ],
                            region: "CA",
                            city: "Mountain View",
                            dependentLocality: "",
                            postalCode: "94043",
                            sortingCode: "",
                            languageCode: "en",
                            organization: "",
                            recipient: "",
                            phone: ""
                        }
                    }
                }
            }
        ],
    },
    {
        id: "12",
        title: "Structure: SamsungPayTokenDirect",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['amount', 'string', "Payment amount"],
                ['cryptogram', 'string', "Not always present. 3-D cryptogram, specifically in EMV 3D Secure.Secure"],
                ['currency_code', 'string', "Payment currency (EUR)"],
                ['eci_indicator', 'string', "Not always present. The Electronic Commerce Indicator (ECI) is a response code used in 3D Secure transactions, specifically EMV 3D Secure."],
                ['tokenPanExpiration', 'string', "Card expiration date in MMYY format"],
                ['utc', 'string', "Message time in UTC milliseconds since epoch"],
                ['tokenPAN', 'string', "Account number for the specific card used for this transaction"],
            ],
        },
        codeData: [
            {
                text: "Example of a general structure:",
                content: {
                    amount: "105",
                    cryptogram: "YwAAAAEAC......UAVrmZgJAQYaA=",
                    currency_code: "EUR",
                    eci_indicator: "05",
                    tokenPanExpiration: "****",
                    utc: "1716469406429",
                    tokenPAN: "****************"
                }
            }
        ],
    },
    {
        id: "13",
        title: "Structure: Card",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['number', 'string (19)', "Card number"],
                ['expire_month', 'string (2)', "Card expiration month in XX format"],
                ['expire_year', 'string (2)', "Last 2 digits of the card expiration date in XX format"],
                ['cvv', 'string (3)', "CVV card code in XXX format"],
                ['token', 'uuid', "Token of the card from which the debit must be made (provided that the parameters <span class='key'>“number”</span>, <span class='key'>“expire_month”</span> and <span class='key'>“expire_year”</span>)"],
                ['name', 'string', "Name of the card that needs to be tokenized (used in the card tokenization service)"],
            ],
        },
        codeData: [
            {
                text: "Example of a general structure:",
                content: {
                    number: "****************",
                    expire_month: "06",
                    expire_year: "10",
                    cvv: "052",
                    token: "3bc00cf5-e163-49a0-abd7-1994fd37c885",
                    name: "Test card"
                }
            }
        ],
    },
    {
        id: "14",
        title: "Structure: CardHolder",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['first_name', 'string (50)', "Last name of the card holder"],
                ['last_name', 'string (50)', "First name of the card holder"],
                ['phone', 'string (12)', "Mobile phone number of the card holder, filled in in the format [country code][number] “44XXXXXXXXXX”"],
                ['email', 'string (50)', "Card holder email address"],
                ['post_code', 'string (16)', "Postal code according to the card holder's address"],
                ['country', 'string (3)', "Three-digit country code based on the cardholder's address"],
                ['state', 'string (50)', "State or region at card holder's address"],
                ['city', 'string (20)', "Name of the city according to the address of the card holder"],
                ['address_line_1', 'string (50)', "The first line of the card holder's address"],
                ['address_line_2', 'string (50)', "Second line of the card holder's address"],
                ['address_line_3', 'string (50)', "Third line of the card holder's address"],
            ],
        },
        codeData: [
            {
                text: "Example structure “CardHolder”:",
                content: {
                    first_name: "Mr",
                    last_name: "Cardholder",
                    country: "804",
                    post_code: "03201",
                    state: "RO",
                    city: "Kyiv",
                    address_line_1: "test",
                    address_line_2: "",
                    address_line_3: "",
                    phone: "380501112233",
                    email: "test@gmail.com"
                }
            }
        ],
    },
    {
        id: "15",
        title: "Structure: Browser",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['accept_header', 'string (2000)', "Contents of HTTP headers sent from the client browser"],
                ['color_depth', 'integer', "A value representing the bit depth of the color\n" +
                "palette for displaying images, in bits per pixel.\n" +
                "Possible values:\n" +
                "1 - 1 bit;\n" +
                "4 - 4 bits;\n" +
                "8 - 8 bits;\n" +
                "15 - 15 bits;\n" +
                "16 - 16 bits;\n" +
                "24 - 24 bits;\n" +
                "32 - 32 bits;\n" +
                "48 - 48 bits"],
                ['ip', 'string (45)', "Browser IP address \nThe IPv4 address is specified as four groups of decimal numbers separated by the “.” character. For example, 1.12.123.255. \nThe IPv6 address is specified as eight groups of numbers in hexadecimal 1-45, separated by the “:” character. For example, 2011:0db8:85a3:0101:0101:8a2e:0370:7334."],
                ['language', 'string (8)', "Browser language specified in IETF BCP47"],
                ['screen_height', 'integer', "The total height of the screen in pixels that will be displayed to the card owner"],
                ['screen_width', 'integer', "The total width of the screen in pixels that will be displayed to the card owner"],
                ['time_different', 'integer', "Time difference between UTC time and the local time of the user's browser in minutes"],
                ['user_agent', 'string (2000)', "Contents of the User-Agent HTTP header"],
                ['java_enabled', 'integer', "An indication that JavaScript can be executed in the user's browser. Possible values: 1, 0"],
                ['window_width', 'integer', "The width of the browser window in pixels in which the pages of the Merchant's website are displayed"],
                ['window_height', 'integer', "The height of the browser window in pixels in which the pages of the Merchant's website are displayed"],
            ],
        },
        codeData: [
            {
                text: "Example structure “Browser”:",
                content: {
                    accept_header: "*/*",
                    color_depth: 24,
                    ip: "1.1.1.1",
                    language: "en",
                    screen_height: 1080,
                    screen_width: 1920,
                    time_different: -180,
                    user_agent: "Mozilla/5.0",
                    java_enabled: 1,
                    window_width: 1024,
                    window_height: 640
                }
            }
        ],
    },
    {
        id: "16",
        title: "Structure: Details",
        tableData: {
            headers: ['Parameter', 'Type', 'Description'],
            content: [
                ['account', 'string', "Account/customer/order number"],
                ['keyName', 'string', "Additional parameters (additionally agreed upon with the PSP manager)"],
            ],
        },
        codeData: [
            {
                text: "Example of a general structure:",
                content: {
                    account: "clientId",
                    requestId: "EC_v1",
                    code: "345612"
                }
            }
        ],
    },
    {
        id: "17",
        title: "Debiting funds from a card",
        description: 'To initiate a debit from a card, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“charge</b>”. If the same request is submitted again without any changes to its parameters, the system will return the status of the original transaction.',
        options: [
            {
                id: "17.1",
                subTitle: "\"Data\" structure for initiating card debit request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['card', 'json', 'Yes', "'Card' structure"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card."],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['comment', 'string', 'No', "Comment on payment"],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If result_url is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                        ['return_url', 'string', 'No', "URL for returning the client to the merchant page after passing 3DS verification. Used if you need to go through 3DS verification to confirm your payment. If return_url is not specified in the structure, the client will remain on the issuing bank page."],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant's system."],
                        ['card_holder', 'json', 'No', "Structure “CardHolder”"],
                        ['browser', 'json', 'No', "Structure “Browser”"],
                        ['details', 'json', 'Yes', "Structure “Details”"],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure for initiating a card debit:",
                        content: {
                            card: {
                                number: "*****************",
                                expire_month: "06",
                                expire_year: "10",
                                cvv: "052",
                            },
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            result_url: "https://merchant.com/user/balance",
                            return_url: "https://merchant.com/product",
                            order_id: "123",
                            details: {
                                account: "123",
                            },
                            card_holder: {
                                first_name: "Mr",
                                last_name: "Cardholder",
                                country: "804",
                                post_code: "03201",
                                state: "RO",
                                city: "Kyiv",
                                address_line_1: "test",
                                address_line_2: "",
                                address_line_3: '',
                                phone: "380501112233",
                                email: "test@gmail.com"
                            },
                            browser: {
                                accept_header: "*/*",
                                color_depth: 24,
                                ip: "1.1.1.1",
                                language: "en",
                                screen_height: 1080,
                                screen_width: 1920,
                                time_different: -180,
                                user_agent: "Mozilla/5.0",
                                java_enabled: 1,
                                window_width: 1024,
                                window_height: 640
                            }
                        }
                    }
                ],
            },
            {
                id: "17.2",
                subTitle: "\"Info\" structure for initiating card debit response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant's payment comment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['3ds_url', 'string', 'No', "URL to check 3D Secure. May be absent if verification is not required"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time the debit was created"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if debiting requires confirmation using an OTP password or 3D Secure."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a response for initiating a card debit:",
                        content: {
                            merchant_id:103,
                            company_id:10,
                            method: "charge",
                            amount:10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            "3ds_url": "https://BANKURL3DS.com/bank",
                            card: "*********7754",
                            card_token: "5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "18",
        title: "Debiting funds from a card to an account",
        description: `
            <p>To debit funds from a card to the Merchant’s account, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to one of the following values:</p>
            <ul class="pl-4">
                <li>- <b  class="font-bold">“debit”</b> - To debit funds from a card to an account using card data or a card token.</li>
                <li>- <b  class="font-bold">“debit_apple_pay”</b> - To debit funds from the card to the account using ApplePay.</li>
                <li>- <b  class="font-bold">“debit_google_pay”</b> - To debit funds from the card to the account using GooglePay.</li>
                <li>- <b  class="font-bold">“debit_samsung_pay”</b> - To debit funds from the card to the account using SamsungPay.</li>
            </ul>
            <p>Resubmitting the same request without any parameter changes will return the status of the original request.</p>
        `,
        options: [
            {
                id: "18.1",
                subTitle: "\"Data\" structure for initiating card debit to account request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['card', 'json', 'Yes', "Structure"],
                        ['token', 'json', 'Optional', "Structure: “ApplePayToken” / “GooglePayToken” / “SamsungPayToken”"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card."],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['comment', 'string', 'No', "Comment on payment"],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If result_url is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be sent to it."],
                        ['return_url', 'string', 'No', "URL for returning the client to the merchant page after passing 3DS verification. Used if you need to go through 3DS verification to confirm your payment. If return_url is not specified in the structure, the client will remain on the issuing bank page."],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant's system."],
                        ['card_holder', 'json', 'No', "Structure “CardHolder”"],
                        ['browser', 'json', 'No', "Structure “Browser”"],
                        ['details', 'json', 'Yes', "Structure “Details”"],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request for initiating a card debit to an account:",
                        content: {
                            card_holder: {
                                first_name: "Mr",
                                last_name: "Cardholder",
                                country: "804",
                                post_code: "03201",
                                state: "RO",
                                city: "Kyiv",
                                address_line_1: "test",
                                address_line_2: "",
                                address_line_3: "",
                                phone: "+380501112233",
                                email: "test@gmail.com",
                            },
                            browser: {
                                accept_header: '*/*',
                                color_depth: 24,
                                ip: "1.1.1.1",
                                language: "en",
                                screen_height: 1080,
                                screen_width: 1920,
                                time_different: -180,
                                user_agent: "Mozilla/5.0",
                                java_enabled: 1,
                                window_width: 1024,
                                window_height: 640
                            }
                        }

                    }
                ],
            },
            {
                id: "18.2",
                subTitle: "\"Info\" structure for initiating card debit to account response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant's comment on payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['3ds_url', 'string', 'No', "URL to check 3D Secure."],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time the debit was created"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation"],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a response for initiating a card debit to an account:",
                        content: {
                            "merchant_id": 103,
                            "company_id": 10,
                            "method": "debit",
                            "amount": 10.01,
                            "currency": "EUR",
                            "comment": "test",
                            "order_id": "123",
                            "payment_id": 12345678,
                            "status": 1,
                            "final": 1,
                            "3ds_url": "https://BANKURL3DS.com/bank",
                            "card": "********7754",
                            "card_token": "5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL",
                            "bank_payment_id": "7754",
                            "bank_name": "bank",
                            "date_create": "2018-06-01 23:44:33",
                            "date_confirm": "2018-06-01 23:45:23",
                            "desc": "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "19",
        title: "Creating a Hosted Card Payment",
        description: `
            <p>To initiate a card payment where the customer enters their card number directly on the PSP-hosted page, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“create”</b>.</p>
            <p>Resubmitting the same request without any parameter changes will return the status of the original request.</p>
        `,
        options: [
            {
                id: "19.1",
                subTitle: "\"Data\" structure for initiating card debit request:",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card."],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['form_type', 'string', 'No', "A parameter that indicates the type of payment form required"],
                        ['comment', 'string', 'No', "Comment on payment"],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If result_url is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                        ['return_url', 'string', 'No', "The URL to which the client will be redirected after the payment is completed. If return_url is not specified in the structure, the redirect will not occur."],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['details', 'json', 'Yes', "Structure “Details”"],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request for initiating a card debit:",
                        content: {
                            "amount":10.01,
                            "currency": "EUR",
                            "comment": "test",
                            "result_url": "https://merchant.com/user/balance",
                            "return_url": "https://merchant.com/product",
                            "order_id": "123",
                            "details": {
                                "account": "123"
                            }
                        }
                    }
                ],
            },
            {
                id: "19.2",
                subTitle: "\"Info\" structure for initiating card debit response:",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant's comment on payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['date_create', 'datetime', 'No', "Date and time the debit was created"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if debiting requires confirmation using an OTP password or 3D Secure."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['card_url', 'string', 'No', "URL for entering customer card details"],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a response for initiating a card debit:",
                        content: {
                            "merchant_id":103,
                            "company_id":10,
                            "method": "charge",
                            "amount":10.01,
                            "currency": "EUR",
                            "comment": "test",
                            "order_id": "123",
                            "payment_id":12345678,
                            "status":1,
                            "final":1,
                            "date_create": "2018-06-01 23:44:33",
                            "date_confirm": "2018-06-01 23:45:23",
                            "card_url": "https://app.net/payment/300153",
                            "desc": "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "20",
        title: "Payment confirmation",
        description: `
            <p>To confirm the debiting of funds from the card, if necessary, confirmation using an OTP password or 3D Secure. The Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“confirm”</b>. Resubmitting the same request without any parameter changes will return the status of the original request.</p>
        `,
        options: [
            {
                id: "20.1",
                subTitle: "\"Data\" structure for confirming the debiting of funds from the card request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['payment_id', 'integer', 'Optional', "Mandatory field if the merchant needs to confirm payment using the payment number in the PSP system."],
                        ['order_id', 'string', 'Optional', "Required field if the merchant needs to confirm payment using the payment number in his system."],
                        ['otp', 'string', 'Optional', "OTP password entered by the client. Required field if the merchant needs to confirm payment using an OTP password."],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If result_url is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request to confirm the debiting of funds from a card:",
                        content: {
                            "payment_id":1001,
                            "order_id": "123",
                            "otp": "234567",
                            "result_url": "https://merchant.com/user/balance"
                        }
                    }
                ],
            },
            {
                id: "20.2",
                subTitle: "\"Info\" structure for confirming the debiting of funds from the card response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant's comment on payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['phone', 'string', 'No', "Phone number"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank/mobile operator system"],
                        ['bank_name', 'string', 'No', "Name of the issuing bank/mobile operator"],
                        ['date_create', 'datetime', 'No', "Date and time the debit was created"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. Might not be present if confirmation using an OTP password or 3D Secure is required for the debit."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a response confirming the debiting of funds from a card:",
                        content: {
                            "merchant_id":103,
                            "company_id":10,
                            "method": "charge",
                            "amount":10.01,
                            "currency": "EUR",
                            "comment": "test",
                            "order_id": "123",
                            "payment_id":12345678,
                            "status":1,
                            "final":1,
                            "card": "********7754",
                            "phone": "380000000000",
                            "card_token": "5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL",
                            "bank_payment_id": "7754",
                            "bank_name": "bank",
                            "date_create": "2018-06-01 23:44:33",
                            "date_confirm": "2018-06-01 23:45:23",
                            "desc": "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "21",
        title: "Two-step (deferred) debit",
        description: `
            <p>The two-step (deferred) debit consists of two consecutive stages:</p>
            <p>1. Pre-authorization. To pre-authorize the debiting of funds from a card, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to one of the following values:</p>
            <ul class="pl-4">
                <li>- <b  class="font-bold">“auth”</b> - to perform authorization using card data or a card token.</li> 
                <li>- <b  class="font-bold">“auth_apple_pay”</b> - to complete authorization using ApplePay.</li> 
                <li>- <b  class="font-bold">“auth_google_pay”</b> - to authorize using GooglePay.</li> 
                <li>- <b  class="font-bold">“auth_samsung_pay”</b> - to complete authorization using SamsungPay.</li> 
                <li>- <b  class="font-bold">“auth_apple_pay_direct”</b> - to perform authorization using ApplePay, if ApplePayToken decryption occurs on the Merchant’s side. In the <span class="key">“additional_params”</span> parameter you must pass the “ApplePayTokenDirect” structure.</li> 
                <li>- <b  class="font-bold">“auth_google_pay_direct”</b> - to perform authorization using GooglePay, if GooglePayTokenToken decryption occurs on the Merchant’s side. In the <span class="key">“additional_params”</span> parameter pass the structure “GooglePayTokenDirect”</li> 
                <li>- <b  class="font-bold">“auth_samsung_pay_direct”</b> - to perform authorization using SamsungPay, if SamsungPayTokenToken decryption occurs on the Merchant’s side. In the <span class="key">“additional_params”</span> parameter pass the structure “SamsungPayTokenDirect”</li> 
            </ul>
            <p>2. Completion of debit. Completion of debiting funds from the card. The Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“complete”</b>.</p>
            <p>Pre-authorization places a hold on the specified amount in the client’s account. The held funds must be either fully or partially debited or unblocked no later than 30 calendar days for Mastercard cards and no later than 7 calendar days for Visa cards.</p>
            <p>The completion of the transaction performs the financial debit of the full amount or part of the blocked funds.</p>
            <p>The final debited amount cannot exceed the pre-authorized amount.</p>
        `,
        options: [
            {
                id: "21.1",
                subTitle: "\"Data\" structure for pre-authorization request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['card', 'json', 'Optional', "‘Card’ structure. Passed when the method is used <b class='font-bold'>auth</b> / <b class='font-bold'>auth_apple_pay_direct</b> / <b class='font-bold'>auth_google_pay_direct</b> / <b class='font-bold'>auth_samsung_pay_direct</b>"],
                        ['token', 'json', 'Optional', "Structure “ApplePayToken” / “GooglePayToken” / “SamsungPayToken”. \nPassed when the method is used <b class='font-bold'>auth_apple_pay</b> / <b class='font-bold'>auth_google_pay</b> / <b class='font-bold'>auth_samsung_pay</b>"],
                        ['additional_params', 'json', 'Optional', "Structure “ApplePayTokenDirect” / GooglePayTokenDirect” / SamsungPayTokenDirect”.\nPassed when the method is used <b class='font-bold'>auth_apple_pay_direct</b> / <b class='font-bold'>auth_google_pay_direct</b> / <b class='font-bold'>auth_samsung_pay_direct</b>"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be blocked."],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['comment', 'string', 'No', "Comment on payment"],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If <span class=\"key\">result_url</span> is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                        ['return_url', 'string', 'No', "URL for returning the client to the merchant page after passing 3DS verification. Used if you need to go through 3DS verification to confirm your payment. If <span class=\"key\">return_url</span> is not specified in the structure, the client will remain on the issuing bank page."],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant's system."],
                        ['card_holder', 'json', 'No', "Structure “CardHolder”"],
                        ['browser', 'json', 'No', "Structure “Browser”"],
                        ['details', 'json', 'Yes', "Structure “Details”"],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a pre-authorization request:",
                        content: {
                            card: {
                                number: "*****************",
                                expire_month: "06",
                                expire_year: "10",
                                cvv: "052"
                            },
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            result_url: "https://merchant.com/user/balance",
                            return_url: "https://merchant.com/product",
                            order_id: "123",
                            details: {
                                account: "123"
                            },
                            card_holder: {
                                first_name: "Mr",
                                last_name: "Cardholder",
                                country: "804",
                                post_code: "03201",
                                state: "RO",
                                city: "Kyiv",
                                address_line_1: "test",
                                address_line_2: '*',
                                address_line_3: "",
                                phone: "+380501112233",
                                email: "test@gmail.com",
                            },
                            browser: {
                                accept_header: "*/*",
                                color_depth: 24,
                                ip: "1.1.1.1",
                                language: "en",
                                screen_height: 1080,
                                screen_width: 1920,
                                time_different: -180,
                                user_agent: "Mozilla/5.0",
                                java_enabled: 1,
                                window_width: 1024,
                                window_height: 640
                            }
                        }
                    }
                ],
            },
            {
                id: "21.2",
                subTitle: "\"Info\" structure for pre-authorization response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant's payment comment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['3ds_url', 'string', 'No', "URL to check 3D Secure. May be absent if verification is not required"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time the debit was created"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. It may be absent if confirmation by OTP password or 3D Secure is required for the debit."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example “Info” structure of a pre-authorization response:",
                        content: {
                            merchant_id: 103,
                            company_id: 10,
                            method: "charge",
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            "3ds_url": "https://BANKURL3DS.com/bank",
                            card: "*********7754",
                            card_token: "5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            },
            {
                id: "21.3",
                subTitle: "\"Data\" structure for completion of debit request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['payment_id', 'integer', 'Optional', "Mandatory field if the merchant needs to confirm payment using the payment number in the PSP system."],
                        ['order_id', 'string', 'Optional', "Required field if the merchant needs to confirm payment using the payment number in his system."],
                        ['amount', 'decimal (11.2)', 'Yes', "Amount to be debited."],
                        ['otp', 'string', 'Optional', "OTP password entered by the client. Required field if the merchant needs to confirm payment using an OTP password."],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If <span class='key'>result_url</span> is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a debit completion request:",
                        content: {
                            "payment_id": 1001,
                            "order_id": 123,
                            "amount": 10.01,
                            "otp": '234567',
                            "result_url": 'https://merchant.com/user/balance',
                        }
                    }
                ],
            },
            {
                id: "21.4",
                subTitle: "\"Info\" structure for completion of debit response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time of creation of debit"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if confirmation via OTP password or 3D Secure is required for debiting."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a debit completion response:",
                        content: {
                            merchant_id: 103,
                            company_id: 10,
                            method: "charge",
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            card: "*********7754",
                            card_token: "5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "22",
        title: "Cancel payment/pre-authorization",
        description: `
            <p>To cancel the debiting of funds / pre-authorization, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“cancel”</b>. Resubmitting the same request without any changes will return the status of the previous request.</p>
            <p>The payment cancellation method is available by agreement with the PSP manager. Payment cancellation is only available on the same day the payment was made.</p>
        `,
        options: [
            {
                id: "22.1",
                subTitle: "\"Data\" structure for payment cancellation/pre-authorization request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['payment_id', 'integer', 'Optional', "Required field if the merchant needs to confirm payment using the payment number in the PSP system."],
                        ['order_id', 'string', 'Optional', "Required field if the merchant needs to confirm payment using the payment number in his system."],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If <span class='key'>result_url</span> is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request to confirm the debiting of funds from a card:",
                        content: {
                            "payment_id": 1001,
                            "order_id": 123,
                            "result_url": 'https://merchant.com/user/balance',
                        }
                    }
                ],
            },
            {
                id: "22.2",
                subTitle: "\"Info\" structure for payment cancellation/pre-authorization response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time of creation of debit"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if confirmation via OTP password or 3D Secure is required for debiting."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a payment cancellation/pre-authorization response:",
                        content: {
                            merchant_id: 103,
                            company_id: 10,
                            method: "charge",
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            card: "*********7754",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "23",
        title: "Recurring payments",
        description: `
            <p>To initiate a recurring payment from a customer’s card, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“recurrent”</b>. Resubmitting the same request without any parameter changes will return the status of the original request.</p>
        `,
        options: [
            {
                id: "23.1",
                subTitle: "\"Data\" structure for recurring card payment request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['order_id', 'string', 'Yes', "Required field if the merchant needs to confirm payment using the payment number in his system."],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['comment', 'string', 'No', "Payment comment"],
                        ['card', 'string', 'Yes', "Structure “Card”"],
                        ['recurrent_id', 'integer', 'Yes', "Unique number of the original payment in the PSP system, according to which the recurring payment is made"],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If result_url is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                        ['details', 'json', 'Yes', "Structure “Details”"],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request for a recurring payment from a card:",
                        content: {
                            order_id: "123",
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            card: {
                                token: '5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL'
                            },
                            recurrent_id: 26789,
                            result_url: 'https://merchant.com/user/balance',
                            details: {
                                account: '123'
                            }
                        }
                    }
                ],
            },
            {
                id: "23.2",
                subTitle: "\"Info\" structure for recurring card payment response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time of creation of debit"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if confirmation via OTP password or 3D Secure is required for debiting."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a recurring payment response from a card:",
                        content: {
                            merchant_id: 103,
                            company_id: 10,
                            method: "charge",
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            card: "*********7754",
                            card_token: "5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "24",
        title: "ApplePay payment processing",
        description: `
            <p>Prerequisites for integration with ApplePay:</p>
            <ul class="pl-4">
                <li>- Your site must operate under the HTTPS scheme and support the TLS protocol.</li>
                <li>- It is necessary to agree to the terms and conditions of ApplePay services.</li>
            </ul>
            <p>ApplePay integration on the website:</p>
            <ul class="pl-4">
                <li>1. You must have an Apple Developer account.</li>
                <li>
                    2. Add a new Merchant ID to your Apple Developer Account:
                    <ul class="pl-4">
                        <li>2.1. Select the Merchant ID you created and click “Edit”.</li>
                        <li>2.2.In the “Merchant Domains” section, click “Add Domain”.</li>
                        <li> 2.3.Register and verify your domain</li>
                    </ul>
                </li>
                <li>
                    3. Create an ApplePay Merchant Identity Certificate:
                    <ul class="pl-4">
                        <li>3.1. In the “ApplePay Merchant Identity Certificate” section, click “Create Certificate”</li>
                        <li>3.2. Follow the steps on Apple's website and then click “Continue.”</li>
                        <li>3.3. Copy the generated certificate in *.pem format to the server. This will be necessary to create an ApplePay Payment Session during the store verification process.</li>
                    </ul>
                </li>
                <li>
                    4. Create an <a href="https://developer.apple.com/documentation/passkit/setting-up-apple-pay">ApplePay Payment processing certificate</a>:
                    <ul class="pl-4">
                        <li>4.1. Request a CSR file generated by PSP.</li>
                        <li>4.2. Generate an ApplePay Payment Processing Certificate and transfer it to the PSP.</li>
                    </ul>
                </li>
            </ul>
            <p>If the Merchant does not have an account with Apple Developer, he can request the necessary data from the PSP (ApplePay Merchant Id, ApplePay Merchant Name, ApplePay Merchant Identity Key). To receive data, the Merchant must provide the domain on which the payment will be made and confirm it upon request from the PSP.</p>
            <p>The Merchant can also activate the ApplePay payment option on the payment page received for the request to initiate debit (see <a href="/?activeOptionId=20">chapter 19</a>). To do this, you need to send a request to the PSP to enable the functionality.</p>
            <p>To integrate ApplePay into your website, follow the instructions on <a href="https://developer.apple.com/documentation/applepayontheweb">link</a>.</p>
            <p>Technical integration with ApplePay is described in <a href="/?activeOptionId=35">chapter 34</a>.</p>
            <br/>
            <p>To make a payment using ApplePay, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“purchase_apple_pay”</b>.</p>
            <p>If the ApplePayToken is decrypted on the Merchant’s side, set the <span class="key">“method”</span> parameter to <b  class="font-bold">“purchase_apple_pay_direct”</b> and pass the “ApplePayTokenDirect” structure in the “additional_params” parameter.</p>
        `,
        options: [
            {
                id: "24.1",
                subTitle: "\"Data\" structure for ApplePay debit request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['token', 'json', 'Optional', "Structure “ApplePayToken”"],
                        ['card', 'json', 'Optional', "Structure ‘Card’. Passed when the method is used <b class='font-bold'>purchase_apple_pay_direct</b>"],
                        ['additional_params', 'json', 'Optional', "Structure: ApplePayTokenDirect. Passed when the method is used <b class='font-bold'>purchase_apple_pay_direct</b>"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card."],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['comment', 'string', 'No', "Payment comment"],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If result_url is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                        ['return_url', 'string', 'No', "URL to which the client will be redirected after completing 3DS verification. Used when 3DS verification is required to confirm the payment."],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure for an ApplePay debit request:",
                        content: {
                            token: {
                                paymentData: {
                                    version: "EC_v1",
                                    data: "6zytphG1trSHa......r9KUi1VTiE3fHGRlvH1Uu4=",
                                    signature: "MIAGCSqGSIb3......2BxTSAAAAAAAAA==",
                                    header: {
                                        ephemeralPublicKey: "MFkwEwYHK......E2N0ew21kkJ5SWQ==",
                                        publicKeyHash: "QJ6nAtw......GU2jnnca77o+4=",
                                        transactionId: "7478f56935e1d87090999e83bd67d924"
                                    }
                                },
                                paymentMethod: {
                                    displayName: "MasterCard 0000",
                                    network: "MasterCard",
                                    type: "credit"
                                },
                                transactionIdentifier: "747878399778B01FA2FB870999E83BD67D924"
                            },
                            details: {
                                account: "123"
                            },
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            result_url: "https://merchant.com/user/balance",
                            return_url: "https://merchant.com/product",
                            order_id: "123"
                        }
                    }
                ],
            },
            {
                id: "24.2",
                subTitle: "\"Info\" structure for ApplePay debit response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['3ds_url', 'string', 'No', "URL to check 3D Secure. May be absent if verification is not required"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time of creation of debit"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if confirmation via OTP password or 3D Secure is required for debiting."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure for a card debit response:",
                        content: {
                            merchant_id: 103,
                            company_id: 10,
                            method: "status",
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            "3ds_url": "https://BANKURL3DS.com/bank",
                            card: "*********7754",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "25",
        title: "GooglePay payment processing",
        description: `
            <p>Prerequisites for integration with GooglePay:</p>
            <ul class="pl-4">
               <li>- Your HTTPS web page has a TLS certificate approved by the domain.</li>
               <li>- Supported browsers include: Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, Opera or UCWeb UC.</li>
               <li>- You have added a valid <a href='https://support.google.com/wallet/answer/12058983?visit_id=638828478624341339-2250060431&rd=1'>payment method</a> in your Google account.</li>
               <li>- You comply with <a href="https://payments.developers.google.com/terms/aup">Google Pay API Acceptable Use Guidelines</a>.</li>
            </ul>
            <p>To integrate GooglePay into your website, follow the instructions on <a href="https://developers.google.com/pay/api/web/overview?hl=ru">link</a>.</p>
            <p>When using the PAYMENT_GATEWAY tokenization type, the Merchant must request the value of the <b  class="font-bold">“gateway”</b> parameter from the PSP.</p>
            <p>When using the DIRECT tokenization type, the Merchant must transfer his private key to the PSP if the Merchant has no ability to decrypt the GooglePayToken structure on his side.</p>
            <p>The Merchant can enable GooglePay as a payment option on the payment page received on the request to create a debit of funds (see <a href="/?activeOptionId=20">chapter 19</a>). To do this, you need to send a request to the PSP to enable the functionality.</p>
            <p>To make a payment using GooglePay, the Merchant must send a general request  with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“purchase_google_pay”</b>.</p>
            <p>If the GooglePayToken is decrypted on the Merchant’s side, set the <span class="key">“method”</span> parameter to <b  class="font-bold">“purchase_google_pay_direct”</b> and include the GooglePayTokenDirect structure in the <span class="key">“additional_params”</span> parameter.</p>
        `,
        options: [
            {
                id: "25.1",
                subTitle: "\"Data\" structure for GooglePay debit request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['token', 'json', 'Optional', "Structure of “GooglePayToken”. Passed when using the <b class='font-bold'>purchase_google_pay</b> method"],
                        ['card', 'json', 'Optional', "Structure ‘Card’. Passed when the <b class='font-bold'>purchase_google_pay_direct</b> method is used"],
                        ['additional_params', 'json', 'Optional', "Structure “GooglePayTokenDirect”. Passed when the <b class='font-bold'>purchase_google_pay_direct</b>"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card."],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['comment', 'string', 'No', "Payment comment"],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If result_url is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                        ['return_url', 'string', 'No', "URL for returning the client to the merchant page after passing 3DS verification. Used if 3DS verification is required to confirm payment. If return_url is not specified in the structure, the client will remain on the issuing bank page."],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure for a GooglePay debit request:",
                        content: {
                            token: {
                                apiVersionMinor: 0,
                                apiVersion: 2,
                                paymentMethodData: {
                                    description: "Mastercard •••• 6944",
                                    tokenizationData: {
                                        type: "PAYMENT_GATEWAY",
                                        token: {
                                            signature: "MEYCIQCbw3......teFzk6+bkOV9Fhr",
                                            intermediateSigningKey: {
                                                signedKey: {
                                                    keyValue: "MFkwEwYHKo...Z8NdL0KZQ",
                                                    keyExpiration: "1618861462000",
                                                },
                                                signatures: [
                                                    "MEUCIQCFI.JTEUWrk90\\u003d"
                                                ],
                                            },
                                            protocolVersion: "ECv2",
                                            signedMessagel: {
                                                encryptedMessage: "fIAEF2.....67TPqogQ",
                                                ephemeralPublicKey: "BP42vKfc.....PSvISCgc",
                                                tag: "WxEgITY......VrRo",
                                            },
                                        },
                                    },
                                    type: "CARD",
                                    info: {
                                        cardNetwork: "MASTERCARD",
                                        cardDetails: "6944"
                                    },
                                }
                            },
                            details: {
                                account: "123"
                            },
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            result_url: "https://merchant.com/user/balance",
                            return_url: "https://merchant.com/product",
                            order_id: "123"
                        }
                    }
                ],
            },
            {
                id: "25.2",
                subTitle: "\"Info\" structure for GooglePay debit response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['3ds_url', 'string', 'No', "URL to check 3D Secure. May be absent if verification is not required"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time of creation of debit"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if confirmation via OTP password or 3D Secure is required for debiting."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: 'Example of the “Info” structure of a GooglePay debit response:',
                        content: {
                            merchant_id: 103,
                            company_id: 10,
                            method: "status",
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            "3ds_url": "https://BANKURL3DS.com/bank",
                            card: "*********7754",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "26",
        title: "SamsungPay payment processing",
        description: `
            <p>Prerequisites for integration with SamsungPay:</p>
            <ul class="pl-4">
                <li>- Your HTTPS web page has a TLS certificate approved by the domain.</li>
                <li>- A device with SamsungPay support is used.</li>
            </ul>
            <p>To integrate SamsungPay into your website, follow the instructions on <a href="https://developer.samsung.com/pay/web/integration.html">link</a>.</p>
            <p>If the Merchant is unable to decrypt the SamsungPayToken structure on their side, they must either provide their private key to the PSP or request a decryption certificate from the PSP.</p>
            <p>The Merchant can also activate the SamsungPay payment option on the payment page received upon request to create a debit of funds (<a href="/?activeOptionId=20">chapter 19</a>). To do this, you need to send a request to the PSP to enable the functionality.</p>
            <p>To initiate a payment using SamsungPay, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“purchase_samsung_pay”</b>.</b>
            <p>If the SamsungPayToken is decrypted on the Merchant’s side, set the <span class="key">“method”</span> parameter to <b  class="font-bold">“purchase_samsung_pay_direct”</b> and include the SamsungPayTokenDirect structure in the <span class="key">“additional_params”</span> parameter.</p>
        `,
        options: [
            {
                id: "26.1",
                subTitle: "\"Data\" structure for SamsungPay debit request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['token', 'json', 'Optional', "Structure “SamsungPayToken”. Passed when using the <b class='font-bold'>purchase_samsung_pay</b> method"],
                        ['card', 'json', 'Optional', "Structure ‘Card’. Passed when using the <b class='font-bold'>purchase_samsung_pay_direct</b> method"],
                        ['additional_params', 'json', 'Optional', "Structure “SamsungPayTokenDirect”. Passed when using the <b class='font-bold'>purchase_samsung_pay_direct</b> method"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card."],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['comment', 'string', 'No', "Payment comment"],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If result_url is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                        ['return_url', 'string', 'No', "URL for returning the client to the merchant page after passing 3DS verification. Used if 3DS verification is required to confirm payment. If return_url is not specified in the structure, the client will remain on the issuing bank page."],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure for a SamsungPay debit request:",
                        content: {
                            token: {
                                method: "3DS",
                                paymentCredential: {
                                    type: "S",
                                    version: "100",
                                    data: "D57oNYr3g...…sL1veNbG9pVg",
                                },
                                paymentInfo: {
                                    card_last4digits: '****',
                                    cardBrand: "mastercard",
                                    orderNumber: "1233123",
                                    billingAddress: {
                                        country: "USA",
                                        addressLine: [
                                            "Chhcсy"
                                        ],
                                        region: "CA",
                                        city: "Mountain View",
                                        dependentLocality: '',
                                        postalCode: "94043",
                                        sortingCode: "",
                                        languageCode: "en",
                                        organization: "",
                                        recipient: "",
                                        phone: "",
                                    },
                                },
                            },
                            details: {
                                account: "123"
                            },
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            result_url: "https://merchant.com/user/balance",
                            return_url: "https://merchant.com/product",
                            order_id: "123"
                        }
                    }
                ],
            },
            {
                id: "26.2",
                subTitle: "\"Info\" structure for SamsungPay debit response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['3ds_url', 'string', 'No', "URL to check 3D Secure. May be absent if verification is not required"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time of creation of debit"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if confirmation via OTP password or 3D Secure is required for debiting."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: 'Example of the “Info” structure for a SamsungPay debit response:',
                        content: {
                            merchant_id: 103,
                            company_id: 10,
                            method: "status",
                            amount: 10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            "3ds_url": "https://BANKURL3DS.com/bank",
                            card: "*********7754",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "27",
        title: "Blik payment processing",
        description: `
            <p>To process a Blik payment, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“purchase_blik”</b>. Resending the request without changing the parameters will return the status of the previous request.</p>
        `,
        options: [
            {
                id: "27.1",
                subTitle: "\"Data\" structure for Blik payment debit request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card."],
                        ['currency', 'string', 'Yes', "Payment currency (PLN)."],
                        ['otp', 'string', 'Yes', "Blik code entered by the customer."],
                        ['comment', 'string', 'No', "Comment on payment"],
                        ['result_url', 'string', 'No', "URL for returning the payment\n" +
                        "status. If the result_url is not\n" +
                        "specified in the structure but was\n" +
                        "provided when the payment point\n" +
                        "was created, the payment status\n" +
                        "will be returned to that URL."],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant's system."],
                        ['card_holder', 'json', 'No', "Structure “CardHolder”"],
                        ['browser', 'json', 'No', "Structure “Browser”"],
                        ['details', 'json', 'Yes', "Structure “Details”"],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure for the Blik payment debit request:",
                        content: {
                            amount: 10.01,
                            currency: "PLN",
                            comment: "test",
                            otp: "012478",
                            result_url: "https://merchant.com/user/balance",
                            order_id: "123",
                            details: {
                                account: "123",
                            },
                            card_holder: {
                                first_name: "Mr",
                                last_name: "Cardholder",
                                country: "804",
                                post_code: "03201",
                                state: "RO",
                                city: "Kyiv",
                                address_line_1: "test",
                                address_line_2: "",
                                address_line_3: '',
                                phone: "380501112233",
                                email: "test@gmail.com"
                            },
                            browser: {
                                accept_header: "*/*",
                                color_depth: 24,
                                ip: "1.1.1.1",
                                language: "en",
                                screen_height: 1080,
                                screen_width: 1920,
                                time_different: -180,
                                user_agent: "Mozilla/5.0",
                                java_enabled: 1,
                                window_width: 1024,
                                window_height: 640
                            }
                        }
                    }
                ],
            },
            {
                id: "27.2",
                subTitle: "\"Info\" structure for Blik payment debit response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant identifier"],
                        ['company_id', 'integer', 'No', "Merchant company identifier"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount that has been (or will be) debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit"],
                        ['comment', 'string', 'No', "Merchant's comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Fatality of the payment status in the PSP system"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time of the debit creation"],
                        ['date_confirm', 'datetime', 'No', "Date and time of the debit confirmation. It may be absent if the debit requires confirmation via OTP password or 3D Secure"],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure for a Blik debit response:",
                        content: {
                            merchant_id:103,
                            company_id:10,
                            method: "purchase_blik",
                            amount:10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 19,
                            final: 0,
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "28",
        title: "Payment status check",
        description: '<p>To check the status of a payment, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“status”</b>.</p>',
        options: [
            {
                id: "28.1",
                subTitle: "\"Data\" structure for status check request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['payment_id', 'integer', 'Optional', "Required field if the merchant needs to check the payment status using Payment number in the PSP system."],
                        ['order_id', 'string', 'Optional', "Required field if the merchant needs to check the payment status using the payment number in his system."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example “Data” structure of a status check request:",
                        content: {
                            "payment_id":103,
                            "order_id": "123",
                        }
                    }
                ],
            },
            {
                id: "28.2",
                subTitle: "\"Info\" structure for status check response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "Amount that has been (or will be) debited from the card."],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['3ds_url', 'string', 'No', "URL to check 3D Secure. May be absent if verification is not required"],
                        ['phone', 'string', 'No', "Phone number"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system / mobile operator"],
                        ['bank_name', 'string', 'No', "Issuing bank name / mobile operator"],
                        ['date_create', 'datetime', 'No', "Date and time of creation of debit"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if confirmation via OTP password or 3D Secure is required for debiting."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure for a card debit response:",
                        content: {
                            merchant_id:103,
                            company_id:10,
                            method: "status",
                            amount:10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            "3ds_url": "https://BANKURL3DS.com/bank",
                            phone: "380000000000",
                            card: "*********7754",
                            card_token: "5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL",
                            bank_payment_id: "7754",
                            bank_name: "Bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "29",
        title: "Mobile Account debit",
        description: `
            <p>To initiate a debit from a mobile account, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b  class="font-bold">“charge_mobile”</b>.</p>
            <p>Resubmitting the same request without any parameter changes will return the status of the original request.</p>
        `,
        options: [
            {
                id: "29.1",
                subTitle: "\"Data\" structure for Mobile Account debit request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['phone', 'string', 'Yes', "Phone number in international format"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card."],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['comment', 'string', 'No', "Payment comment"],
                        ['result_url', 'string', 'No', "URL to which the client will be redirected for payment status. If result_url is not specified in the structure, but was specified when creating the payment acceptance point, the payment status will be returned to the specified URL."],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['details', 'json', 'Yes', "Structure “Details”"],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request to debit funds from a mobile account:",
                        content: {
                            phone: '380000000000',
                            amount: 10.01,
                            currency: 'EUR',
                            comment: 'test',
                            result_url: "https://merchant.com/user/balance",
                            order_id: "123",
                            details: {
                                account: '123'
                            }
                        }
                    }
                ],
            },
            {
                id: "29.2",
                subTitle: "\"Info\" structure for Mobile Account debit response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['phone', 'string', 'No', "Phone number"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the mobile operator system"],
                        ['bank_name', 'string', 'No', "Mobile operator name"],
                        ['date_create', 'datetime', 'No', "Date and time of creation of debit"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if confirmation via OTP password is required for debiting."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a response for debiting funds from a mobile account:",
                        content: {
                            merchant_id:103,
                            company_id:10,
                            method: "charge_mobile",
                            amount:10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            phone: "380000000000",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "30",
        title: "Retrieving payment status and details",
        description: `
            <p>To receive the payment status and related information via <b class="font-bold">callback</b>, the <b class="font-bold">result_url</b> must be included in the corresponding request.</p>
            <p>If the <b class="font-bold">result_url</b> is not provided in the request structure but was specified during the creation of the payment acceptance point, the callback will be sent to that predefined URL.</p>
            <p>The payment status will only be returned once the transaction reaches a final state in the system.</p>
        `,
        options: [
            {
                id: "30.1",
                subTitle: "\"Info\" structure for status and payment information response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['amount', 'decimal (11.2)', 'Yes', "The amount to be debited from the card"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['phone', 'string', 'No', "Phone number"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time of creation of debit"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation. May be absent if confirmation via OTP password or 3D Secure is required for debiting."],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure for a card debit response:",
                        content: {
                            merchant_id:103,
                            company_id:10,
                            method: "status",
                            amount:10.01,
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            phone: "380000000000",
                            card: "*********7754",
                            bank_payment_id: "7754",
                            bank_name: "Bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "31",
        title: "Card information retrieval service",
        description: `
            <p>To retrieve information based on a card number, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b class="font-bold">“card_information”</b>.</p>
        `,
        options: [
            {
                id: "31.1",
                subTitle: "\"Data\" structure for obtaining information by card number request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['card', 'json', 'Yes', "“Card” structure. Only the “number” parameter of the “Card” structure must be provided."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request to obtain information by card number:",
                        content: {
                            card: {
                                number: "****************"
                            },
                        }
                    }
                ],
            },
            {
                id: "31.2",
                subTitle: "\"Info\" structure for obtaining information by card number response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['status', 'integer', 'Yes', 'PSP response status'],
                        ['bin', 'string', 'Yes', 'BIN of cards'],
                        ['bank', 'string', 'Yes', 'Issuing bank name of card'],
                        ['card', 'string', 'Yes', 'Name of MPS card'],
                        ['type', 'string', 'No', 'Type of card'],
                        ['level', 'string', 'No', 'Card level'],
                        ['country', 'string', 'Yes', 'Card issuing bank country name'],
                        ['countryCode', 'string', 'Yes', 'Card issuer bank country code'],
                        ['website', 'string', 'No', 'Website of the card issuer bank'],
                        ['phone', 'string', 'No', 'Phone number of the card issuer bank'],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a response for debiting funds from a mobile account:",
                        content: {
                            "status":100,
                            "bin":"400000",
                            "bank":"INTL HDQTRS-CENTER OWNED",
                            "card":"VISA",
                            "type":null,
                            "level":"TRADITIONAL",
                            "country":"United States",
                            "countryCode":"US",
                            "website":null,
                            "phone":null
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "32",
        title: "LookUp verification service",
        description: `
            <p>The LookUp verification operation consists of two consecutive parts:</p>
            <ul class="pl-4">
                <li>1. Sending LookUp code. The Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b class="font-bold">“send_lookup”</b>.</li>
                <li>2. Verifying the LookUp code. To verify the code, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b class="font-bold">“verify_lookup”</b>.</li>
            </ul>
            <p>During LookUp verification, a temporary hold is placed on the client’s funds.</p>
            <p>The held amount is automatically released back to the client’s account once the process is complete.</p>
        `,
        options: [
            {
                id: "32.1",
                subTitle: "\"Data\" structure for LookUp send request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['card', 'json', 'Optional', "Structure ‘Card’"],
                        ['currency', 'string', 'Yes', "Payment currency (EUR)"],
                        ['comment', 'string', 'No', "Payment comment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a LookUp send request:",
                        content: {
                            card: {
                                number: "****************",
                                expire_month: "06",
                                expire_year: "10",
                                cvv: '052',
                            },
                            currency: 'UAH',
                            comment: 'test',
                            order_id: "123",
                        }
                    }
                ],
            },
            {
                id: "32.2",
                subTitle: "\"Info\" structure for LookUp send response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time when the code generation was created"],
                        ['date_confirm', 'datetime', 'No', "Date and time of debit confirmation"],
                        ['date_success', 'datetime', 'No', "The date and time of the debit, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a LookUp send response:",
                        content: {
                            merchant_id:103,
                            company_id:10,
                            method: "send_lookup",
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            card: "*********7754",
                            card_token: "5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            },
            {
                id: "32.3",
                subTitle: "\"Data\" structure for LookUp code verification request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['payment_id', 'integer', 'Optional', "Mandatory field if the merchant needs to confirm the code using the payment number in the PSP system."],
                        ['order_id', 'string', 'Optional', "Required field if the merchant needs to confirm the code using the payment number in their system."],
                        ['code', 'string', 'Yes', "Lookup code."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a debit completion request:",
                        content: {
                            payment_id: 1001,
                            order_id: "123",
                            code: "12345678",
                        }
                    }
                ],
            },
            {
                id: "32.4",
                subTitle: "\"Info\" structure for LookUp check response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['merchant_id', 'integer', 'No', "Merchant ID"],
                        ['company_id', 'integer', 'No', "Merchant company ID"],
                        ['method', 'string', 'Yes', "Method name"],
                        ['currency', 'string', 'Yes', "Currency of the debit transaction"],
                        ['comment', 'string', 'No', "Merchant’s comment on the payment"],
                        ['order_id', 'string', 'Yes', "Payment number in the merchant system"],
                        ['payment_id', 'integer', 'Yes', "Payment number in the PSP system"],
                        ['status', 'integer', 'Yes', "Payment status in the PSP system"],
                        ['final', 'integer', 'Yes', "Indicates whether the payment status is final in the PSP system"],
                        ['card', 'string', 'No', "Masked card number"],
                        ['card_token', 'string', 'No', "Card token"],
                        ['bank_payment_id', 'string', 'No', "Payment number in the issuing bank system"],
                        ['bank_name', 'string', 'No', "Issuing bank name"],
                        ['date_create', 'datetime', 'No', "Date and time when the code generation was created"],
                        ['date_confirm', 'datetime', 'No', "Date and time of code confirmation."],
                        ['date_success', 'datetime', 'No', "Date and time of code confirmation, if it was successful."],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a debit completion response:",
                        content: {
                            merchant_id:103,
                            company_id:10,
                            method: "verify_lookup",
                            currency: "EUR",
                            comment: "test",
                            order_id: "123",
                            payment_id:12345678,
                            status: 1,
                            final: 1,
                            card: "*********7754",
                            card_token: "5Nb0cujK8tAmZGm8Qi93BHALhEoqsBoL",
                            bank_payment_id: "7754",
                            bank_name: "bank",
                            date_create: "2018-06-01 23:44:33",
                            date_confirm: "2018-06-01 23:45:23",
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "33",
        title: "Card tokenization service",
        description: `
            <p>The tokenization service includes the following methods:</p>
            <ul>
                <li>1. Save the new card and receive its token. To call a method, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b class="font-bold">“card_token_save”</b>.</li>
                <li>2. Obtaining card data linked to the account using its token. To call a method, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b class="font-bold">“card_token_find”</b>.</li>
                <li>3. Obtaining card data linked to the account. To call a method, the Merchant must send a general request with the <span class="key">“method”</span> parameter set to <b class="font-bold">“card_token_list”</b>.</li>
                <li>4. Deleting card data and its token associated with the account. To call a method, the Merchant must send a general request structure, with the <span class="key">“method”</span> parameter set to <b class="font-bold">“card_token_delete”</b>.</li>
            </ul>
            <p>The merchant can control the level at which the card will be saved by passing the corresponding value in the <span class="key">“save_type”</span> parameter:</p>
            <ul>
                <li>- to save the card token for all existing merchant points, you must pass the value <b class="font-bold">“merchant”</b>;</li>
                <li>- to save a card token for the current point, the merchant must pass the value <b class="font-bold">“point</b>”.</li>
            </ul>
        `,
        options: [
            {
                id: "33.1",
                subTitle: "\"CardList\" structure",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['token', 'uuid', 'Yes', "Card token"],
                        ['number', 'string', 'Yes', "Masked card number"],
                        ['name', 'string', 'Yes', "Card name"],
                    ],
                },
            },
            {
                id: "33.2",
                subTitle: "\"Data\" structure for saving a new card and receiving its token request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['card', 'json', 'Yes', "Structure ‘Card’"],
                        ['user_id', 'string', 'Yes', "Account to which the card will be linked"],
                        ['save_type', 'string', 'Yes', "The level at which the bank card will be stored."],
                        ['order_id', 'string', 'Yes', "Request number in the merchant’s system."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request to save a new card and receive its token:",
                        content: {
                            card: {
                                number: "****************",
                                expire_month: "06",
                                expire_year: "10",
                                cvv: '052',
                                name: 'Test card',
                            },
                            user_id: '123456789',
                            save_type: 'merchant',
                            order_id: "123",
                        }
                    }
                ],
            },
            {
                id: "33.3",
                subTitle: "\"Info\" structure for saving a new card and receiving its token response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['order_id', 'string', 'No', "Request number in the merchant’s system."],
                        ['card_list', 'array', 'No', "Array of structures “CardList”"],
                        ['status', 'integer', 'Yes', "Request status in the system PSP"],
                        ['final', 'integer', 'Yes', "Fatality of the request status in the PSP system"],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of the response to saving a new card and receiving its token:",
                        content: {
                            card_list: [
                                {
                                    token: '6370a453-2df6-4432-bcf6-097c6739e279',
                                    number: "400000******0044",
                                    name: 'Test card',
                                }
                            ],
                            order_id: "123",
                            status: 1,
                            final: 1,
                            desc: "Description of operation"
                        }
                    }
                ],
            },
            {
                id: "33.4",
                subTitle: "\"Data\" Structure for receiving data from a card linked to an account using its token request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['card', 'json', 'Yes', "Structure 'Card'. Only the \"token\" parameter is required in this structure."],
                        ['user_id', 'string', 'Yes', "Account to which the card will be linked"],
                        ['save_type', 'string', 'Yes', "The level at which the bank card was saved."],
                        ['order_id', 'string', 'Yes', "Request number in the merchant’s system."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request to obtain data from a card linked to an account using its token:",
                        content: {
                            card: {
                                token: '6370a453-2df6-4432-bcf6-097c6739e279',
                            },
                            user_id: '123456789',
                            save_type: 'merchant',
                            order_id: "123",
                        }
                    }
                ],
            },
            {
                id: "33.5",
                subTitle: "\"Info\" structure for receiving card data linked to an account using its token response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['order_id', 'string', 'No', "Request number in the merchant’s system."],
                        ['card_list', 'array', 'No', "Array of structures “CardList”"],
                        ['status', 'integer', 'Yes', "Request status in the system PSP"],
                        ['final', 'integer', 'Yes', "Fatality of the request status in the PSP system"],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure for obtaining data from a card linked to an account using its token:",
                        content: {
                            card_list: [
                                {
                                    token: '6370a453-2df6-4432-bcf6-097c6739e279',
                                    number: "400000******0044",
                                    name: 'Test card',
                                }
                            ],
                            order_id: "123",
                            status: 1,
                            final: 1,
                            desc: "Description of operation"
                        }
                    }
                ],
            },
            {
                id: "33.6",
                subTitle: "\"Data\" structure for receiving card data linked to an account request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['user_id', 'string', 'Yes', "Account to which the card will be linked"],
                        ['save_type', 'string', 'Yes', "The level at which the map was saved."],
                        ['order_id', 'string', 'Yes', "Request number in the merchant’s system."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request for obtaining data of cards linked to the account:",
                        content: {
                            user_id: '123456789',
                            save_type: 'merchant',
                            order_id: "123",
                        }
                    }
                ],
            },
            {
                id: "33.7",
                subTitle: "\"Info\" structure for receiving card data linked to the account response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['order_id', 'string', 'No', "Request number in the merchant’s system."],
                        ['card_list', 'array', 'No', "Array of structures “CardList”"],
                        ['status', 'integer', 'Yes', "Request status in the system PSP"],
                        ['final', 'integer', 'Yes', "Fatality of the request status in the PSP system"],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a response to receive card data linked to an account:",
                        content: {
                            card_list: [
                                {
                                    token: '6370a453-2df6-4432-bcf6-097c6739e279',
                                    number: "400000******0044",
                                    name: 'Test card',
                                },
                                {
                                    token: '5ef94ff8-cbb4-4d26-a115-be8a23730392',
                                    number: "400000******0002",
                                    name: 'Test card 2',
                                }
                            ],
                            order_id: "123",
                            status: 1,
                            final: 1,
                            desc: "Description of operation"
                        }
                    }
                ],
            },
            {
                id: "33.8",
                subTitle: "\"Data\" structure for deleting card data and its token associated with an account request",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['card', 'json', 'Yes', "Structure ‘Card’. Structure includes only Parameter “token”"],
                        ['user_id', 'string', 'Yes', "Account to which the card will be linked"],
                        ['save_type', 'string', 'Yes', "The level at which the map was saved."],
                        ['order_id', 'string', 'Yes', "Request number in the merchant’s system."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Request,
                        text: "Example of the “Data” structure of a request to delete card data and its token associated with an account:",
                        content: {
                            card: {
                                token: '6370a453-2df6-4432-bcf6-097c6739e279'
                            },
                            user_id: '123456789',
                            save_type: 'merchant',
                            order_id: "123",
                        }
                    }
                ],
            },
            {
                id: "33.9",
                subTitle: "\"Info\" structure for deleting card data and its token associated with an account response",
                tableData: {
                    headers: ['Parameter', 'Type', 'Mandatory', 'Description'],
                    content: [
                        ['order_id', 'string', 'No', "Request number in the merchant’s system."],
                        ['status', 'integer', 'Yes', "Request status in the system PSP"],
                        ['final', 'integer', 'Yes', "Fatality of the request status in the PSP system"],
                        ['desc', 'string', 'No', "Description provided by the PSP regarding the payment."],
                    ],
                },
                codeData: [
                    {
                        codeSource: CodeSourceEnum.Response,
                        text: "Example of the “Info” structure of a response to delete card data and its token associated with an account:",
                        content: {
                            order_id: "123",
                            status: 1,
                            final: 1,
                            desc: "Description of operation"
                        }
                    }
                ],
            }
        ]
    },
    {
        id: "34",
        title: "Encryption/Decryption",
        description: `
            <p>Encryption and signature</p>
            <p>To encrypt or decrypt data in requests and responses, the Merchant uses a symmetric session key and 2 RSA keys:</p>
            <ul class="pl-4">
                <li>- PSP public key;</li>
                <li>- private key of the payment acceptance point;</li>
            </ul>
            <p>The PSP public key is issued to the Merchant after it is created in the PSP system. The merchant can receive the private key of the payment acceptance point after creating this point in the PSP system. The Merchant generates a symmetric session key immediately before sending the request.</p>
        `,
        options: [
            {
                id: "34.1",
                subTitle: "Encryption and signature of requests",
                codeData: [
                    {
                        text: `
                            <p>To encrypt request data, the Merchant must generate a symmetric session key and encrypt the “Data” structure (a request for a specific method in the form of a JSON string) using the “aes-256-ctr” algorithm, and then encode the resulting value in BASE64. The resulting value must be assigned to the “info” field in the general request structure.</p> 
                            <p>The symmetric session key and non-zero IV that were used to encrypt the "Data" structure must be BASE64 encoded and stored in the "Key" structure. Using the PSP public RSA key, encrypt the “Key” structure and encode the resulting value in BASE64. the resulting value must be placed in key in the general request structure.</p>
                        `,
                        content: `/**
 * @return array
 * @param string $data
 * @desc encrypts $data and returns the encrypted data as a BASE64 string. In case of an error, it throws an exception.
 */
public function getEncryptedData($data) {
    $cipher = "aes-256-ctr";
    if (!in_array($cipher, openssl_get_cipher_methods())) {
        throw new Exception ("Wrong cipher!");
    }
    $ivLen = openssl_cipher_iv_length($cipher);
    $iv = openssl_random_pseudo_bytes($ivLen);
    $encryptKey = openssl_random_pseudo_bytes(64);
    $key = json_encode(array(
        'iv' => base64_encode($iv),
        'key' => base64_encode($encryptKey)
    ));
    $publicKey = openssl_get_publickey($this->publicKey);
    if(!$publicKey) {
        throw new Exception("Public key error!");
    }
    if(!openssl_public_encrypt($key, $encrypted, $publicKey)) {
        throw new Exception("Encryption error!");
    }
    $result = [
        'info' => openssl_encrypt($data, $cipher, $encryptKey, 0, $iv),
        'key' => base64_encode($encrypted)
    ];
    return $result;
}`
                    },
                    {
                        text: `
                            <p>To sign the request data, the Merchant must use the private RSA key of the Merchant’s payment acceptance point to calculate the signature of the structure</p>
                            <p>“Data” (request for a specific method in the form of a JSON string) using the SHA256 algorithm and encode the resulting value in BASE64, then place it in sign in the general request structure.</p>
                        `,
                        content: `/**
 * @return string
 * @param string $data
 * @desc signs $data and returns the digital signature as a BASE64 string. In case of an error, it throws an exception.
 */
public function getSignData($data) {
    $privateKey = openssl_get_privatekey($this->privateKey, $this->passphrase);
    if(!$privateKey) {
        throw new Exception("Private key error!");
    }
    if(!openssl_sign($data, $signature, $privateKey, OPENSSL_ALGO_SHA256)) {
        throw new Exception("Sign error!");
    }
    return base64_encode($signature);
}`
                    }
                ],
            },
            {
                id: "34.2",
                subTitle: "Decryption and signature verification of responses",
                codeData: [
                    {
                        text: `
                            <p>To decrypt the response to the Merchant when receiving data from the PSP need to decode the key data from BASE64 and decrypt it using the private RSA key of the payment acceptance point. The resulting value is a “Key” structure in the form of a JSON string. The merchant needs to decode the key and iv data of the “Key” structure from BASE64.</p>
                            <p>Next, the Merchant decrypts them using a symmetric session key and a non-zero initializing vector using the “aes-256-ctr” algorithm. The decrypted string represents the “Info” structure of a specific method in the form of a JSON string.</p>
                        `,
                        content: `/**
 * @return string
 * @param string $info
 * @param string $key
 * @desc deciphers $info and returns the “Info” structure of a specific method as a JSON string. In case of an error, it throws an exception.
 */
public function getDecryptedInfo($info, $encryptedKey) {
    $cipher = "aes-256-ctr";
    $privateKey = openssl_get_privatekey($this->privateKey, $this->passphrase);
    if (!$privateKey) {
        throw new Exception("Private key error!");
    }
    if (!openssl_private_decrypt(base64_decode($encryptedKey), $decrypted, $privateKey)) {
        throw new Exception("Decrypted error!");
    }
    $key = json_decode($decrypted, true);
    if (empty($key) || !isset($key['key'], $key['iv']) || empty($key['key']) || empty($key['iv'])) {
        throw new Exception("Empty key or iv!");
    }
    $result = openssl_decrypt($info, $cipher, base64_decode($key['key']), 0, base64_decode($key['iv']));
    return $result;
}`
                    },
                    {
                        text: `
                            <p>To verify and confirm that the PSP is the sender of the response, the Merchant needs to check the correctness of the signature of the decrypted data of a specific method in the form of a JSON string using the PSP's public RSA key.</p>
                        `,
                        content: `/**
* @return void
* @param array $info
* @desc Verifies the message $info and the signature $sign, decoded from BASE64. In case of an
error, an exception is thrown.
*/
public function verifySignInfo ($info, $sign) {
    $publicKey = openssl_get_publickey($this->publicKey);
    if(!$publicKey) {
        throw new Exception(“Public key error!”);
    }
    $signature = base64_decode($sign);
    if(!openssl_verify($info, $signature, $publicKey, “sha256WithRSAEncryption”)) {
        throw new Exception(“Sign error!”);
    }
}`,
                        afterCodeText: `
                            <p>If the signature is incorrect, the Merchant must consider such a response invalid and notify the PSP of receipt of such a response.</p>
                        `,
                    }
                ],
            },
            {
                id: "34.3",
                subTitle: "Plain signature",
            },
            {
                id: "34.4",
                subTitle: "Signature verification",
                codeData: [
                    {
                        text: `
                            <p>Signature verification</p>
                            <p>To verify that the PSP is the sender of the response when using the “plain” encryption type, the Merchant must recursively sort the keys in the “Data” structure in ascending order.</p>
                        `,
                        content: `/**
* @param array $sortArray
* @return array
* @desc сортирует
*/
public function recursiveKSort (array $sortArray): array
{
    ksort($sortArray);
    foreach ($sortArray as $key => $value) {
        if (is_array($value)){
            $sortArray[$key] = $this->recursiveKSort($value);
        }
    }
    return $sortArray;
}`
                    },
                    {
                        text: `
                            <p>Next, the Merchant must verify the correctness of the signature of the specific method’s data, formatted as a JSON string, using the PSP’s public RSA key.</p>
                        `,
                        content: `/**
* @return void
* @param string $info
* @desc Checks the correspondence between the message $info and the signature 
*       $sign, decoded from BASE64. In case of an error, throws an exception.
*/
public function verifySignInfo ($sortInfo, $sign) {
    $sortInfoString = json_encode($sortInfo);
    $publicKey = openssl_get_publickey($this->publicKey);
    if(!$publicKey) {
        throw new Exception(“Public key error!”);
    }
    $signature = base64_decode($sign);
    if(!openssl_verify($sortInfoString, $signature, $publicKey, “sha256WithRSAEncryption”)) {
        throw new Exception(“Sign error!”);
    }
}`,
                        afterCodeText: `
                            <p>If the signature is invalid, the Merchant must treat the response as untrustworthy and notify the PSP of its receipt.</p>
                        `,
                    }
                ],
            }
        ]
    },
    {
        id: "35",
        title: "Technical integration with ApplePay",
        description: `
            <p>To integrate ApplePay into your website, follow the instructions on the <a href="https://developer.apple.com/documentation/applepayontheweb">link</a>.</p>
        `,
        codeData: [
            {
                text: `
                    <p><a href="https://developer.apple.com/documentation/applepayontheweb/checking-for-apple-pay-availability">Payment possibility</a> examination with ApplePay.</p>
                `,
                content: `if (window.ApplePaySession){
    let merchantIdentifier = 'Your Merchant Id';
    let promise = ApplePaySession.canMakePaymentsWithActiveCard(merchantIdentifier);
    promise.then(function (canMakePayments) {
        if (canMakePayments) {
            // Show button ApplePay
        }   
    });
}`
            },
            {
                text: `
                    <p>Handle user interactions with the ApplePay button:</p>
                `,
                content: `function clickApplePayButton () {
    let merchantID = 'Your Merchant Name';
    let request = {
        "countryCode": "UA",
        "currencyCode": "EUR",
        "merchantCapabilities": ["supports3DS"],
        "supportedNetworks": ["visa", "masterCard"],
        "total": {
            "label": "Your Merchant Name", 
            "amount": "Payment Amount"
        }
    }
    var session = new ApplePaySession(3, request); 
    session.begin();
    session.onvalidatemerchant = (event) => {
        const validationURL = event.validationURL;
        const promiseValidate = validateMerchantUrl(event.validationURL);
        promiseValidate.then(function (merchantSession) {
            session.completeMerchantValidation(merchantSession);
        });
    };
    session.onpaymentauthorized = function (event) {
        if (event.payment.token) {
            // event.payment.token - the token that needs to be passed to "ApplePayToken"
            session.completePayment(ApplePaySession.STATUS_SUCCESS);
        } else {
            session.completePayment(ApplePaySession.STATUS_FAILURE);
        }
    };
};`,
            },
            {
                text: `
                    <p>Send a request to your server to obtain the <a href="https://developer.apple.com/documentation/applepayontheweb/requesting-an-apple-pay-payment-session">session object</a></p>
                `,
                content: `function validateMerchantUrl(validationURL) { 
    return new Promise((resolve, reject) => {
        $.post(host, JSON.stringify({url: validationURL}))
            .done(function(data) { 
                try {
                    let resultValidateMerchant = JSON.parse(data);
                    resolve(resultValidateMerchant);
                } catch (e) {
                    reject();
                }
            })
            .fail(function() {
                reject();
            });
    });
}`,
            }
        ],
    },
    {
        id: "36",
        title: "Error codes reference",
        tableData: {
            headers: ['Error code', 'Final status', 'Description'],
            content: [
                ['0', 'No', 'New payment'],
                ['1', 'No', 'Error executing request'],
                ['2', 'Yes', 'Request data error'],
                ['3', 'Yes', 'Another unknown error'],
                ['4', 'Yes', 'Unsuccessful payment'],
                ['5', 'Yes', 'Payment not found using the specified details'],
                ['6', 'Yes', 'Payment returned'],
                ['7', 'Yes', 'Test payment'],
                ['8', 'No', 'Client OTP confirmation required'],
                ['9', 'No', '3DS verification required'],
                ['10', 'No', "Sender's CVV code is required"],
                ['11', 'No', 'Sender information required'],
                ['12', 'No', 'Recipient data required'],
                ['13', 'No', 'Waiting for client to enter phone number'],
                ['14', 'No', 'Awaiting confirmation by ivr call'],
                ['15', 'No', 'PIN code confirmation awaited'],
                ['16', 'No', 'Captcha confirmation awaited'],
                ['17', 'No', 'Awaiting confirmation of the login password'],
                ['18', 'No', 'Awaiting confirmation in the application'],
                ['19', 'No', 'Payment is being processed'],
                ['20', 'No', 'The payment has been created and is awaiting completion by the sender'],
                ['21', 'No', 'Expected bitcoin transfer from client'],
                ['22', 'No', 'Payment pending verification'],
                ['24', 'No', "The client's money has been debited, confirmation of delivery of the goods is awaited"],
                ['25', 'No', "The amount has been successfully blocked on the sender's account"],
                ['26', 'Yes', 'Cash payment is expected at TCO'],
                ['27', 'No', 'Waiting for the customer to scan the QR code'],
                ['28', 'No', 'Waiting for confirmation of payment by the client in the application'],
                ['29', 'No', 'The method of reimbursement from the recipient has not been established'],
                ['31', 'No', 'The invoice was created successfully, payment is pending'],
                ['32', 'No', 'Payment funds are reserved for refunding a previously submitted application'],
                ['35', 'No', "Sender's card details are required"],
                ['36', 'Yes', 'Payment confirmation time has expired'],
                ['37', 'Yes', 'Payment prohibited'],
                ['38', 'Yes', 'The payment status must be clarified manually'],
                ['39', 'Yes', 'Insufficient funds on the card'],
                ['40', 'Yes', 'The card does not exist'],
                ['41', 'Yes', 'The card is lost or stolen'],
                ['42', 'Yes', 'Invalid expiration date'],
                ['43', 'Yes', 'Transaction limit exceeded'],
                ['44', 'Yes', 'The transaction is not authorized by the issuing bank'],
                ['45', 'Yes', 'Failed payment'],
                ['46', 'Yes', 'Unsuccessful payment'],
                ['47', 'Yes', 'Unsuccessful payment'],
                ['48', 'Yes', 'Payment without 3DS is prohibited, payment will be canceled'],
                ['49', 'No', 'Payment confirmation required'],
                ['50', 'Yes', 'Method not allowed'],
                ['51', 'Yes', 'Failed payment'],
                ['52', 'Yes', 'Failed payment'],
                ['53', 'Yes', 'Failed payment'],
                ['54', 'Yes', 'Failed payment'],
                ['55', 'Yes', 'Failed payment'],
                ['56', 'Yes', 'Cancellation is not possible'],
                ['57', 'No', 'The invoice was created successfully, payment is pending at the bank'],
                ['58', 'No', 'LookUp code sent'],
                ['59', 'Yes', 'LookUp code verified'],
                ['60', 'Yes', 'Number of attempts exceeded'],
                ['61', 'Yes', 'Payment using the specified details is no longer possible'],
                ['62', 'Yes', 'Payment returned, carried out under a different ID'],
                ['63', 'Yes', 'Payment disputed'],
                ['64', 'No', 'LookUp not confirmed'],
                ['65', 'Yes', 'Number of LookUp of attempts exceeded'],
                ['66', 'No', 'Payment cancellation is being processed'],
                ['67', 'Yes', 'Technical limit, contact your personal manager'],
                ['68', 'No', '3DS verification required'],
                ['69', 'Yes', 'Failed payment'],
                ['70', 'Yes', 'Failed payment'],
                ['71', 'Yes', 'Card token was not found using the specified details'],
                ['100', 'Yes', 'Operation completed successfully'],
            ],
        },
    },
    {
        id: "37",
        title: "Payment flow diagrams",
        diagramsData: [
            {
                text: `
                    <p>Below is a diagram showing the payment processing flow using the following methods:</p>
                    <ul class="pl-4">
                        <li>⦁ charge</li>
                        <li>⦁ debit</li>
                        <li>⦁ debit_apple_pay</li>
                        <li>⦁ debit_google_pay</li>
                        <li>⦁ debit_samsung_pay</li>
                        <li>⦁ purchase_apple_pay</li>
                        <li>⦁ purchase_apple_pay_direct</li>
                        <li>⦁ purchase_google_pay</li>
                        <li>⦁ purchase_google_pay_direct</li>
                        <li>⦁ purchase_samsung_pay</li>
                        <li>⦁ purchase_samsung_pay_direct</li>
                    </ul>
                `,
                diagram: {
                    light: '/assets/documentation/diagrams/debiting-funds-from-the-card.webp',
                    dark: "/assets/documentation/diagrams/debiting-funds-from-the-card-dark.webp",
                }
            },
            {
                text: `
                    <p>Below is a diagram illustrating the payment flow using the following methods:</p>
                    <ul class="pl-4">
                        <li>⦁ auth</li>
                        <li>⦁ auth_apple_pay</li>
                        <li>⦁ auth_google_pay</li>
                        <li>⦁ auth_samsung_pay</li>
                        <li>⦁ auth_apple_pay_direct</li>
                        <li>⦁ auth_google_pay_direct</li>
                        <li>⦁ auth_samsung_pay_direct</li>
                    </ul>
                `,
                diagram: {
                    light: '/assets/documentation/diagrams/two-step-write-off.webp',
                    dark: "/assets/documentation/diagrams/two-step-write-off-dark.webp",
                }
            },
            {
                text: `
                    <p>Diagram of the payment flow for the “create” methods:</p>
                `,
                diagram: {
                    light: '/assets/documentation/diagrams/creation-of-a-debit-transaction.webp',
                    dark: "/assets/documentation/diagrams/creation-of-a-debit-transaction-dark.webp",
                }
            },
            {
                text: `
                    <p>Below is a diagram showing the cancellation of a payment or pre-authorization using the “cancel” method.</p>
                `,
                diagram: {
                    light: '/assets/documentation/diagrams/payment-pre-authorization-cancellation.webp',
                    dark: "/assets/documentation/diagrams/payment-pre-authorization-cancellation-dark.webp",
                }
            }
        ]
    },
    {
        id: "38",
        title: "Test credentials and data",
        description: `
            <p><b class="font-bold">URL</b> - <a href="https://api.psp-release.net/api">https://api.psp-release.net/api</a></p>
            <p><b class="font-bold">merchant_point_id</b> - 1000</p>
        `,
        codeData: [
            {
                text: `
                    <p><b class="font-bold">Plain key:</b></p>
                `,
                content: `MIIJKAIBAAKCAgEAm6531W6JHi8R`
            },
            {
                text: `
                    <p><b class="font-bold">Private key:</b></p>
                `,
                content: `-----BEGIN RSA PRIVATE KEY-----
MIIJKAIBAAKCAgEAm6531W6JHi8R/x2vZk9wEbk5IvHzZqvMlChA2Su2WJp4lqYr
7hnze3MojYq5SwCVFOecAC3ab1HDWeLKw9SN1XcPtdDk+/LCzpbqVL55fxPS9+HQ
BiF5iLt82tGRd/Hrcbg8emlN+vcLWXfuHvRGZq+1qWJV9EcWSK/HRrfwNP5Qq3ai
H49jkAYS32x1aZ22oZTxwFd3BBAyJzI6Er7uk9IXJwG1N2PdcN0LJN3DZAhzriUI
VJJ375V1FglxK83m8VulS/IOTqloEGktT0IUwfBjmVCi0o5Ok2Elfxjeqg8ADMkj
+2n+Z4Xvc2zbr2Ld+A2mNjccEPRL5mdWr6PW/eCYY2XKBm/dQlnUUToCuhCWT7+6
OHvHw+Db1hLo/PwrTOw8NAKpx+rg83Qt7ytEUxerjFr7RQkr+KMriQDGwbHbe0x2
1D9a6GS73Qx+ucW98mASosYv0sDoHWCqOto0p4FdJXwcKRWySU0oesKN8gLENMDU
OazNrmHHyCoNrCqz8YDmDJD8Km4mYC8xi1W+M8UFig3M0dby5H/g5aJjiLjsHbR5
p/L64qS/gdktcg65UYiNXFLZgY5iVY5o3hXzQKF51TidLxVslDK0/aRlOFjG4Mgp
dz+1aLFRff2TvLl9g8pjQ8AssxPy9v80r+QSlMJFKm/JDdwG1Dh48ZUz8SUCAwEA
AQKCAgA7dBGHjMMIp+kziF6nr8aYvie31LajixCBtC2vwiXNCJDs12EHeRmnF39x
Ln08y2gjp5/H4br9sDfuZ9IPn2jbELELOk94eGk1BCVRX7x+b0+uIqqS7M3BDfjM
iCQJrnW/5CAUj4qcQSQwcsCZSahpJsk1erxgoZU9BQQRWcV+N3EPSir36oaXRfqH
IKBmSTip1HvOfJiTEKxWk7Ph3NC32w/Ecb6G/LhglcnftmEcHq4u3y2jPpxW/rjM
RabWl7eOjPU/X51fJQr82W3YSuAqgGdI8aZ8yqPvXLY5J4JBZ6EZQOdg6EWju16K
shPjkto6FNxY8Arj3qftwaE1Slib22E0wfNUQfrHJ5OHSHL0rC4JJqgtf+6umNTD
KKsRdoxoNKYAOeu4layv9bUldX0FL3SiZc0sSOk5ALdyG0bRTLy9orn9N4znJwmH
4quT2yJQHxGsAVT4qd/fFfuar+LExX68rEcI9g9ExMo/gT9n95ATheFiUuzqiDyP
JW4ea5DOVBxqh5bN9K3nHiSKUbDI1r4AHw5F+q+/qi+rcoO/DPOiUTqT/8GEdlOq
u9t6jWVRU2bwK7hHkTwKpsV44N1Yjs1TzgGJ0tY6JzMD+ObN86jwW11i2Ig/9sqF
w6tJSXT+lX5v8ZBl9jlCMVMoczihjsyUlUvYmTlM2a+BGtXvMQKCAQEAyXHrs8Co
UpyNlaaqMBpQS2EaIH5YlpKkDYwfmKLsfYgcuvCxLyzl6EagneRMJpF/vBUE+EBv
cJYUrCwr4I2p5RJAGoWR0ZQUPeo6OJV7D01kGSfy8pwKdqb9OdNiGf+gcGnl34Qf
E+PYMbSgTPy35Witq6cD2CxVuYPrvaayA/JNYzKySsY90aW+86Xei62xsICkKTvI
Ov2b+wIFyCLA89gkXtnDJjkc3rympELQ7KQqPTdrQJETG+GI6s3HxBcK9uHTolpX
A75OLTbenDjcXRSBf3cFp96svKtsBbbLnNcw+M/PhEPdv6ooBK++KGFDgB2GdLdC
epAvmVZrr2AtSwKCAQEAxdfJxyW9TuQ6fZ1mmV74kdU2EKJnZudSErGpVF1IKY7I
6hTsLlFdjoQsG5W+5RZiJLQXQYMMCA+sI1gJbbR79l/5x11lb4OpMT65aQx8tfep
eIb9Cq2+EsTw9W2mRJcsinhm5j4OX6lDSGLpcGHge3WuYZhSTb52WWRP8dnykKZ0
 ZpTirpwnKjCQFs7kaOcJQ/NWRfVuKpuytmIxNWCN/evYOeAoSMsOzo+XFudfYAcs
 hiBuKOdj6raFVns3993+zIiDk/9Ba1K9BrVIMUN8z+OXfzfCqlddAPA97bShsJzp
 r0eLJVy/fsLkZCVZwOspfuP5jdMDQi+DU+5UNDqFTwKCAQEAxzRIiTDzQv5dZKez
 lG3xCRm05H0MzZmlcWAnvqEei+SVxKdQD/6uO8vb+UdRprIrRqrihzvw97zyJHBp
 011DrKsniRKc6Esu2StO97WaQ7+cROQkc5WrIzpvH0fRszP+TCvsjePxd5HQsRaV
 jow6rjmdxCkcvCDbhODXtmupjg2GSZpQhXEUoMTu17InKKlTFd+gdsYPc4ZnQQj2
/rqfZINRNBrTyHCiBAE6KSWJxPlya6bqAKd15hRZeRiVe2vuA8W9qsb7VVBTrpKc
AJCaGdG1XX8tsJua5df+sofZQffrDaEy7PDP0EFL4ZaIzRWh0odf9vtiWiFLcK7t
Pjg1kQKCAQA/Vl8Fv4JEoHJNRrfTAAGKBn0hhCygWAwBahkwphB1JX4S2pHmHixa
dNv+FMmhY7IV2AXd9ktCxWmxgvy5v180N/OqLK9NrRPcbR1EkTfXtaruqCCYa5j/
P0d4+xqQuOkMh5FBwrotS+37XZcoYF1SiRFDs1UeCIyw/5lMbx7lyjRXpvCPP/SV
4Cgw9RlQsC5aL6v+B522TFRBaVwhn4C1uuxlUuryqvdZj8SqE3aIMqPBaN57f+CQ
AtDbJ+V6F/r7lfSxy7Uw27MiU6UCCH4Lu+wDUWGj0QY4R7E7yWk+Nm3lrHzSgEfa
GCCwIvkB9wc41VlOWzCe3sEnfJQ+iEGnAoIBABRMmYq4Jw432d9V8DN60TfUZsu7
PmUo5CalUJIVYg2kmtPMeLOChf4AmDMSMSmyFuQAhpc47Lb+LojMycThfYfV8OPJ
+OZ4dHoneG6Vzqb3g0dxjxsgAZlxQ8U7VabzRqtfXdgy6sMahB3umlf2nPzrh7xL
Lr1TxU4Wlhj5L0a6wFz2fLddacZC9nIsIk0R8QVv8fYdbxsRIqZ0QFQKU9Ul3+Ja
5K0K98ZRqy5mV+SXs6T69PoUzIfnO+oHz2M4OVlYdNCqZDEh85Q26S7yQtSuejat
5cF6nxd3hBQ8eLmcvaICmlbMjs4CrehuQ2Q9VDD89YcWBrJR7PCVmI076Kg=
-----END RSA PRIVATE KEY-----
`
            },
            {
                text: `
                    <p><b class="font-bold">Public Key:</b></p>
                `,
                content: `-----BEGIN PUBLIC KEY-----
MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAkNxtnQnO0G/AmHfwAO61
I/iwm+FXZk6yUtFZjnK9HeH8GELraHhO6plYaJ2NyDe7rYzVWbrBKClmNBYiogJc
5kmi+5rnW1xtEMnAaIvI21rbHHsbylOW/pEYt5AhW9DO0Avyt58Lw4YgjE3F0W+L
lgf4IL2I7Nfi//RDhEv4qDVJpn5/9rta3zmsI2HgdrLrP3E2Qvnt8B3U8LXSzzrz
EFai/LQtaXyuhUstQeGYSZ9iNi26+9d92jkthRzjAdXId+i8ZK9Ptx/mNnvm8zAp
brQJ7Sy13YEBWQrnM0DUJwywqdetoNiNL2ygDWi1xch2eJExjSk9uqSfXNjyFOZq
fet53co3nCo8NU9ObPMocNNfkrPjxXRBQZgASUwQwuf6K0D5eCbkOSTZJTrd9dy8
/Al9+DMUYjwvb3hT2Rx5FNFx8gZhivPhIcVRP/z8n6lIWIAR47kqC5+EUT/X4BCe
MHolFpVcEtbelEgOyIW6vDBpEDSeXX0TeQkP4bqC3fg1FGhaRvsufZIwyycRp8rv
xMdTwfmhQwIhI80uzOU8awWHZluEkLnCWNRGblFburlTCZKDrbJlacgZYg7GaujV
rDjCANYVTE9rIgQ+aSu+TdhsljaVpGdgl28gmFz1TjQ1yVpaSJbc3CfQtb5yxBMl
m5pgP/zqr/0AWleKzm9fW88CAwEAAQ==
-----END PUBLIC KEY-----
`
            },
        ],
    }
]
