import * as Yup from "yup";

export const limitsFormValidationSchema = Yup.object().shape({
    merchant_point_id: Yup.string().required("Point is required"),

    amount_volume: Yup.number()
            .typeError("Monthly Volume must be a number")
            .min(0.1, "Monthly Volume must be at least 0,10")
            .max(1000000000, "Monthly Volume must be at most 1000000000,00")
            .required("Monthly Volume is required"),

    amount_volume_percent: Yup.number()
            .typeError("Alert Percent must be a number")
            .integer("Alert Percent must be an integer")
            .min(0, "Alert Percent must be at least 0")
            .max(500, "Alert Percent must be at most 500")
            .required("Alert Percent is required"),

    amount_single_min: Yup.number()
            .typeError("Transaction minimum must be a number")
            .min(0.1, "Transaction minimum must be at least 0.10")
            .max(3000, "Maximum must be at most 3000.00")
            .required("Transaction minimum is required")
            .test(
                    "min-max",
                    "Minimum transaction cannot be greater than maximum transaction",
                    function (value) {
                        const { amount_single_max } = this.parent;
                        if (value === undefined || amount_single_max === undefined) return true;
                        return value <= amount_single_max;
                    }
            ),

    amount_single_max: Yup.number()
            .typeError("Transaction maximum must be a number")
            .min(0.1, "Transaction maximum must be at least 0.10")
            .max(3000, "Transaction maximum must be at most 3000.00")
            .required("Transaction maximum is required"),

    amount_day: Yup.number()
            .typeError("Day must be a number")
            .min(0.1, "Day must be at least 0.10")
            .max(100000, "Day must be at most 100000.00")
            .required("Day is required"),

    amount_month: Yup.number()
            .typeError("Month must be a number")
            .min(0.1, "Month must be at least 0.10")
            .max(100000, "Month must be at most 100000.00")
            .required("Month is required"),

});
