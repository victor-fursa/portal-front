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
        merchant: { check: isMerchantProject, href: "/", src: "/assets/merchant.png", alt: "elyspay" },
    };

    const activeLogo = Object.values(projectLogos).find(({ check }) => check());

    if (!activeLogo) return null;

    return <LogoLink {...activeLogo} />;
};

export default Logo;
