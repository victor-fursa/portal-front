import moment from "moment";
import data from '@emoji-mart/data'
import { init } from 'emoji-mart'
import { API, Paths } from "@/*/paths.config.js";
init({data});

const SupportChatMessage = ({ message, previousMessage, initials }) => {
    const encodedImagePath = message.image_url ? encodeURIComponent(message.image_url): null;

    const isSameAuthorAsPrevious = previousMessage? !message.is_support === !previousMessage.is_support : false;

    const isSameSupportAsPrevious = previousMessage? message.is_support === previousMessage.is_support: false;

    const renderTextWithEmojis = (inputText) => {
        const regex = /(:[a-zA-Z0-9_]+:)/g;

        return inputText?.split(regex).map((part, index) => {
            if (regex.test(part)) {
                const emojiId = part.slice(1, -1);
                return <em-emoji key={index} id={emojiId} size={16}></em-emoji>;
            }
            return part;
        });
    };

    return (
            <div className={`chat-message-wrapper  ${message.is_support ? 'is-support' : 'recipient'}`}>
                {!isSameSupportAsPrevious &&
                        <img src="/icons/support.svg"
                             alt="Profile"
                             className="support-profile-image"/>}
                <div className={`chat-message`}>
                    <div className="message">
                        {renderTextWithEmojis(message.text)}
                    </div>
                    {encodedImagePath &&
                    <a href={`${API}${Paths.GetImagePath}?url=${encodedImagePath}`} target="_blank" className="screenshot-wrapper" rel="noreferrer">
                        <img src={`${API}${Paths.GetImagePath}?url=${encodedImagePath}`} alt="Screenshot" className="screenshot"/>
                    </a>
                    }
                    <div className="time">{moment.unix(message.created_at).format('HH:mm')}</div>
                </div>
                {!isSameAuthorAsPrevious && (
                        <div className="user-profile-image">{initials}</div>)}

            </div>
    )
};

export default SupportChatMessage;