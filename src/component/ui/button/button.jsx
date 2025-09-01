export const ButtonTypeEnum = {
    Primary: 'primary',
    Secondary: 'secondary',
    Accent: 'accent',
    Black: 'black',
    Stroke: 'stroke',
    StrokeBlack: 'stroke-black',
    Transparent: 'transparent',
    Icon: 'icon',
}
export const ButtonSizeEnum = {
    XL: 'xl',
    L: 'l',
    M: 'm'
}
const Button = ({
                    children,
                    onClick,
                    disabled = false,
                    className = '',
                    type = ButtonTypeEnum.Primary,
                    size = ButtonSizeEnum.M,
                    buttonType = 'button',
                }) => {
    const variantStyles = {
        primary: 'primary-button',
        secondary: 'secondary-button',
        accent: 'accent-button',
        stroke: 'stroke-button',
        'stroke-black': 'stroke-black-button',
        transparent: 'transparent-button',
        icon: 'icon-button',
    };

    const variantSizes = {
        m: 'btn-m-size',
        l: 'btn-l-size',
    };

    return (
            <button
                    type={buttonType}
                    onClick={onClick}
                    disabled={disabled}
                    className={`ui-button ${variantStyles[type]} ${variantSizes[size]} ${className}`}
            >
                {children}
            </button>
    );
};

export default Button;
