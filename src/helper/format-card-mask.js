export const formatCardMask = (cardNumber) => {
    if (!cardNumber || cardNumber.length !== 16) {
        return cardNumber;
    }
    const firstPart = cardNumber.slice(0, 4);
    const secondPart = cardNumber.slice(4, 6);
    const lastPart = cardNumber.slice(-4);

    return `${firstPart} ${secondPart}** **** ${lastPart}`;
};