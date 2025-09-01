import {TextContent} from "@pages/documentation/components/content/text";
import ImageWithTheme from "@pages/documentation/components/image-with-theme";
import {CodeSourceEnum} from "@pages/documentation/constants/common";
import {useContext} from "react";
import {InfoNotificationContext} from "@pages/documentation/contexts/info-notification/info-notification-context";
import {NotificationType} from "@pages/documentation/components/notification/notification-options";

const syntaxHighlight = (json) => {
    if (!json) return "";

    json = json
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    return json.replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
         (match) => {
            let cls = "number";
            if (/^"/.test(match)) {
                if (/:$/.test(match)) {
                    cls = "key";
                } else {
                    cls = "string";
                }
            } else if (/true|false/.test(match)) {
                cls = "boolean";
            } else if (/null/.test(match)) {
                cls = "null";
            }
            return '<span class="' + cls + '">' + match + "</span>";
        }
    );
}

export const CodeContent = ({text, content, codeSource, afterCodeText }) => {
    const {onShowNotification} = useContext(InfoNotificationContext);

    const onCopyLinkBtnClick = () => {
        navigator.clipboard.writeText(typeof content === 'string' ? content : JSON.stringify(content, null, 2))
            .then(r => onShowNotification(NotificationType.SuccessBlue, {text: 'Successfully copied to the clipboard'}))
            .catch(error => onShowNotification(NotificationType.Error, {text: 'Something went wrong'}));
    }

    return (
        <>
            {text && <TextContent text={text}/>}
            <div
                className='syntax flex flex-col gap-2.5 p-4 rounded-[8px] border border-table-border dark:border-table-border-dark bg-table-body-bg dark:table-body-bg-dark'>
                <div
                    className="flex justify-between items-center p-[10px_12px] bg-table-header-bg dark:bg-table-header-bg-dark">
                    <span>
                        {codeSource === CodeSourceEnum.Response && 'Response'}
                        {codeSource === CodeSourceEnum.Request && 'Request'}
                    </span>
                    <div onClick={onCopyLinkBtnClick}
                         className="cursor-pointer flex items-center gap-4 text-[16px] not-italic font-medium leading-[24px] text-text-primary dark:text-text-content-dark">
                        <span>{typeof content === 'string' ? 'Copy' : 'JSON'}</span>
                        <ImageWithTheme
                            width={20}
                            height={20}
                            lightSrc='/assets/documentation/copy.svg'
                            darkSrc='/assets/documentation/copy-dark.svg'
                            lightClass={`w-[20px] min-w-[20px] h-[20px`}
                            darkClass={`w-[20px] min-w-[20px] h-[20px`}
                            alt='copy'
                        />
                    </div>
                </div>
                {content && (
                    <pre
                        className='overflow-x-auto'
                        dangerouslySetInnerHTML={{
                            __html: typeof content === 'string' ? content : syntaxHighlight(JSON.stringify(content, undefined, 2))
                        }}
                    />
                )}
            </div>
            {afterCodeText && <TextContent text={afterCodeText}/>}
        </>
    )
}