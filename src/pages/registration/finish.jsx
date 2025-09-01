import {useTranslation} from "react-i18next";
import {useSelector} from "react-redux";
import "@styles/registration.scss";
import {RoutesEnum} from "@routes/routes.enum.js";
import {useNavigate} from "react-router-dom";
import {HeaderRegistration} from "@/*/component/layout/header-registration.jsx";
import {AppFooter} from "@/*/component/layout/footer.jsx";
import isFinsteeProject from "@helper/is-finstee-project.js";
import isPaioProject from "@helper/is-paio-project.js";

export const Finish = () => {
    const { t } = useTranslation();
    const isFinished = useSelector((state) => state.registration.isFinished);
    const isFinstee = isFinsteeProject();
    const isPaio = isPaioProject();
    const navigate = useNavigate();
    if (!isFinished ) {
        navigate(RoutesEnum.StartRegistration)
    }

    return (
        <main id="content" role="main" className="main registration">
            <div id='wrap'>
                <HeaderRegistration/>
                <div className="container">
                <div className="mx-auto" style={{maxWidth: '400px'}}>
                    <div className="panel">
                        <div className="card-body white-panel">
                            {isFinstee
                                ? <img src='/icons/finstee-reg-finish.svg' alt='check-icon'/>
                                : ''}
                            {isPaio
                                ? <img src='/icons/ok-sign.svg' alt='check-icon'/>
                                : ''}
                            <h3 className="panel-heading">Thank you for choosing us</h3>
                            <div className="panel-heading-helper">Wait for a letter with further instructions in your mail.</div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <AppFooter/>
        </main>
    );
};

