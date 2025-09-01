const Loader = ({
                    message,
                    size = 32,
                    isOverlay = false,
                    centered = false,
                }) => {
    return (
            <div className={`ui-loader-container loader-container ${isOverlay ? 'loader-container-overlay' : ''}`}>
                <div className={`${centered ? 'centered' : ''}`}>
                <div className="loader loader-main-color" style={{width: `${size}px`, height: `${size}px`, minHeight: `${size}px`}}></div>
                {message && <div className="loader-message">{message}</div>}
                </div>
            </div>)

}
export default Loader;