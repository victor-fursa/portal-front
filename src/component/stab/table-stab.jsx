import "@styles/table-stab.scss";
import isFinsteeProject from "@helper/is-finstee-project.js";

export const TableStab = () => {
    const isFinstee = isFinsteeProject();

    return (
        <div className='stab-container'>
            <div className="backround-stub"></div>
            <div className="backround-stub"></div>
            <div className="backround-stub"></div>
            <div className="backround-stub"></div>
            <div className="backround-stub"></div>
            <div className="backround-stub"></div>
            <div className="backround-stub"></div>
            <div className="backround-stub"></div>
            <div className="backround-stub"></div>
            <div className="backround-stub"></div>
            <div className="stab-image-container">
                {isFinstee ?
                <img src='/icons/union.svg' alt="union.svg" />
                : ''}
                <div className='stab-text'>There is no data here yet. <br/>
                    The data will appear as soon as you start working.</div>
            </div>
        </div>
    );
};
