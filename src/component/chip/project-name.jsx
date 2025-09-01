import isFinsteeProject from "@helper/is-finstee-project.js";
import isPaioProject from "@helper/is-paio-project.js";
import isMerchantProject from "@helper/is-merchant-project.js";
import isNovatumProject from "@helper/is-novatum-project.js";
import isMyauPayProject from "@helper/is-myaupay-project.js";
import isSmartflowProject from "@helper/is-smartflow-project.js";
import isGangapayProject from "@helper/is-gangapay-project.js";
import isLynxpayProject from "@helper/is-lynxpay-project.js";

const ProjectName = () => {
    const projects = {
        finstee: { check: isFinsteeProject, name: "Finstee" },
        paio: { check: isPaioProject, name: "PAIO" },
        merchant: { check: isMerchantProject, name: "Digimeth" },
        myaupay: { check: isMyauPayProject, name: "MyauPay"},
        novatum: { check: isNovatumProject, name: "Novatum" },
        smartflow: { check: isSmartflowProject, name: "Smartflow" },
        gangapay: { check: isGangapayProject, name: "Gangapay" },
        lynxpay: { check: isLynxpayProject, name: "Lynxpay" },
    };

    const project = Object.values(projects).find(({ check }) => check());

    if (!project) return null;

    return project.name;
};

export default ProjectName;
