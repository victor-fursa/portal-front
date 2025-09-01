import isFinsteeProject from "@helper/is-finstee-project.js";

export const AppFooter = () => {

    const isFinstee = isFinsteeProject()

    if (isFinstee) {
        return (
            <footer className="inline-links-footer">
                <span>2024 Relume. All right reserved.</span>
                <nav>
                    <a href="https://finstee.com/terms-and-conditions">Terms &amp; Conditions</a>
                    <a href="https://finstee.com/legal-notice">Legal Notice</a>
                    <a href="https://finstee.com/risk-appetite-policy">Risk Appetite Policy</a>
                    <a href="https://finstee.com/privacy-policy">Privacy Policy</a>
                    <a href="https://finstee.com/cookies-policy">Cookies Policy</a>
                </nav>
            </footer>
        );
    }
    return (
        <footer >
            <div className="copyright">© Company ltd  2023</div>
            <div className="links">
                <a>Privacy Policy</a>
                <a>Security Policy</a>
            </div>
        </footer>
    );
};
