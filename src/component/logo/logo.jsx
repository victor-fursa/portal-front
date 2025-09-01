import isFinsteeProject from "@helper/is-finstee-project.js";
import isPaioProject from "@helper/is-paio-project.js";
import isMerchantProject from "@helper/is-merchant-project.js";
import isNovatumProject from "@helper/is-novatum-project.js";
import isMyauPayProject from "@helper/is-myaupay-project.js";
import isSmartflowProject from "@helper/is-smartflow-project.js";
import isGangapayProject from "@helper/is-gangapay-project.js";
import isLynxpayProject from "@helper/is-lynxpay-project.js";

const LogoLink = ({ href, src, alt, text }) => (
        <a className="navbar-brand" href={href}>
            {src ? <img src={src} alt={alt} className="logo"/> : text}
        </a>
);

const Logo = () => {
    const projectLogos = {
        finstee: { check: isFinsteeProject, href: "https://finstee.com/", src: "/icons/finstee.svg", alt: "Finstee" },
        paio: { check: isPaioProject, href: "/", src: "/icons/paio.svg", alt: "PAIO" },
        merchant: { check: isMerchantProject, href: "/", src: "/assets/logo.png", alt: "Digimeth" },
        myaupay: { check: isMyauPayProject, href: "/",  src: "/icons/myaupay.svg", alt: "MyauPay"},
        novatum: { check: isNovatumProject, href: "/", src: "/icons/novatum.svg", alt: "Novatum logo" },
        smartflow: { check: isSmartflowProject, href: "/", src: "/icons/smartflow.svg", alt: "Smartflow logo" },
        gangapay: { check: isGangapayProject, href: "/", src: "/icons/gangapay.svg", alt: "Gangapay logo" },
        lynxpay: { check: isLynxpayProject, href: "/", src: "/icons/lynxpay.svg", alt: "Lynxpay logo" },
    };

    const activeLogo = Object.values(projectLogos).find(({ check }) => check());

    if (!activeLogo) return null;

    return <LogoLink {...activeLogo} />;
};

export default Logo;
