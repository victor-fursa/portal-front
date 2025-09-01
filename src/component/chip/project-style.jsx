import isFinsteeProject from "@helper/is-finstee-project.js";
import isPaioProject from "@helper/is-paio-project.js";
import isMerchantProject from "@helper/is-merchant-project.js";
import isNovatumProject from "@helper/is-novatum-project.js";
import isMyauPayProject from "@helper/is-myaupay-project.js";
import isSmartflowProject from "@helper/is-smartflow-project.js";
import isGangapayProject from "@helper/is-gangapay-project.js";
import isLynxpayProject from "@helper/is-lynxpay-project.js";

const ProjectStyle = () => {
    const projects = {
        finstee: { check: isFinsteeProject, name: "finstee-theme" },
        paio: { check: isPaioProject, name: "paio-theme" },
        merchant: { check: isMerchantProject, name: "digimeth-theme" },
        myaupay: { check: isMyauPayProject, name: "myaupay-theme"},
        novatum: { check: isNovatumProject, name: "novatum-theme" },
        smartflow: { check: isSmartflowProject, name: "smartflow-theme" },
        gangapay: { check: isGangapayProject, name: "gangapay-theme" },
        lynxpay: { check: isLynxpayProject, name: "lynxpay-theme" },
    };

    const project = Object.values(projects).find(({ check }) => check());

    if (!project) return null;

    return project.name;
};

export default ProjectStyle;
