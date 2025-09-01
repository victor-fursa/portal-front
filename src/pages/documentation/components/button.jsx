import React from 'react';

export const ButtonTypeEnum = {
    Blue: 'blue',
    Pink: 'pink',
    White: 'white',
    Black: 'black',
    BlueStroke: 'blue-stroke',
    WhiteStroke: 'white-stroke',
    BlackStroke: 'black-stroke',
    WhiteGhost: 'white-ghost',
    BlackGhost: 'black-ghost',
};

export const ButtonSizeEnum = {
    md: 'md',
    lg: 'lg',
};

export const Button = ({
    type = ButtonTypeEnum.White,
    size = ButtonSizeEnum.md,
    disabled,
    children,
    className = '',
    title = '',
    onClick,
    isSubmit = false,
}) => {
    const typeStyles = {
        [ButtonTypeEnum.Blue]:
            'bg-blue [box-shadow:0px_1px_4px_0px_rgba(79,_100,_235,_0.37)] text-text-white [text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.10)] hover:opacity-90',
        [ButtonTypeEnum.Pink]:
            'bg-pink [box-shadow:0px_1px_4px_0px_rgba(79,_100,_235,_0.37)] text-text-white [text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.10)] hover:opacity-90',
        [ButtonTypeEnum.White]:
            'bg-white [box-shadow:0px_1px_4px_0px_rgba(79,_100,_235,_0.37)] text-[#000] [text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.10)] hover:bg-text-white',
        [ButtonTypeEnum.Black]:
            'bg-black [box-shadow:0px_1px_4px_0px_rgba(79,_100,_235,_0.37)] text-[#fff] [text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.10)] hover:bg-text-black',
        [ButtonTypeEnum.BlueStroke]:
            '[text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.10)] border border-blue text-blue [box-shadow:0px_1px_4px_0px_rgba(79,_100,_235,_0.37)] hover:opacity-70',
        [ButtonTypeEnum.WhiteStroke]:
            '[text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.10)] border border-white text-white [box-shadow:0px_1px_4px_0px_rgba(79,_100,_235,_0.37)] hover:text-black hover:bg-white',
        [ButtonTypeEnum.BlackStroke]:
            '[text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.10)] border border-black text-black [box-shadow:0px_1px_4px_0px_rgba(79,_100,_235,_0.37)] hover:text-white hover:bg-black',
        [ButtonTypeEnum.WhiteGhost]:
            'bg-transparent hover:[box-shadow:0px_1px_4px_0px_rgba(79,_100,_235,_0.37)] text-[#000] [text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.10)]',
        [ButtonTypeEnum.BlackGhost]:
            'bg-transparent hover:[box-shadow:0px_1px_4px_0px_rgba(79,_100,_235,_0.37)] text-[#fff] [text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.10)]',
    };

    const sizeStyles = {
        [ButtonSizeEnum.md]: 'px-6 py-3 text-[18px] text-[18px] rounded-[18px] font-medium leading-[26px] tracking-normal',
        [ButtonSizeEnum.lg]: 'px-6 py-[22px] rounded-[21px] text-[24px] font-medium leading-[26px] tracking-normal',
    };

    const disableStyle = disabled ? 'pointer-events-none opacity-50' : '';

    return (
        <button
            disabled={disabled}
            onClick={onClick}
            type={isSubmit ? 'submit' : 'button'}
            className={`${className} w-auto flex cursor-pointer justify-center items-center whitespace-nowrap transition-all focus:outline-none ${typeStyles[type]} ${sizeStyles[size]} ${disableStyle}`}
        >
            {children ? children : title}
        </button>
    );
};
