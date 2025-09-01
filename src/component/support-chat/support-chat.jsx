import "@styles/ui-components/support-chat.scss";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    attachNewFile,
    fetchLatestThread,
    markChatAsSeen,
    refreshMessages,
    sendMessage,
    startThread
} from "@slices/supportChatSlice.js";
import { getInitials, groupMessagesByDay } from "@/*/component/support-chat/support-chat.util.js";
import useOutsideClick from "@/*/hooks/outsideClick.js";
import SupportChatMessage from "@/*/component/support-chat/components/support-chat-message.jsx";
import UploadFileComponent from "@/*/component/support-chat/components/upload-file.jsx";

const SupportChat = () => {
    const dispatch = useDispatch();
    const {
        thread,
        messages,
        hasNewMessages,
        supportRequestClosed,
        totalMessages
    } = useSelector((state) => state.supportChat);
    const groupedMessages = useMemo(() => groupMessagesByDay(messages), [messages]);

    const [loadingMore, setLoadingMore] = useState(false);
    const [preventUpdateIfLoadMore, setPreventUpdateIfLoadMore] = useState(false);
    const limit = 10;
    const [offset, setOffset] = useState(limit);

    const {profile} = useSelector((state) => state.profile);
    const initials = getInitials(profile.name);


    const chatRef = useRef(null);
    const loadMoreRef = useRef(null);
    const resetLoadMoreRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [fileId, setFileId] = useState(null);
    useOutsideClick(chatRef, () => setIsOpen(false), isOpen);

    const [message, setMessage] = useState('');


    const [startThreadRequested, setStartThreadRequested] = useState(false);
    const toggleChat = () => setIsOpen((prev) => !prev);

    useEffect(() => {
        dispatch(fetchLatestThread());
    }, []);


    useEffect(() => {
        !supportRequestClosed && setStartThreadRequested(false)
    }, [supportRequestClosed]);


    useEffect(() => {
        if (isOpen && hasNewMessages) {
            dispatch(markChatAsSeen({threadId: thread.id}))
                    .then(() => dispatch(refreshMessages({threadId: thread.id})));
            resetLoadMore();
        }
    }, [isOpen, hasNewMessages]);

    useEffect(() => {
        if (thread?.id && !supportRequestClosed && !preventUpdateIfLoadMore) {
            const intervalId = setInterval(() => dispatch(refreshMessages({ threadId: thread.id })), 20000);
            return () => clearInterval(intervalId);
        }
    }, [dispatch, thread?.id, supportRequestClosed, preventUpdateIfLoadMore]);


    const resetLoadMore = useCallback(() => {
        setOffset(limit);
        setPreventUpdateIfLoadMore(false);
    })
    const handleSendMessage = (message) => {
        if (!message.trim() && !fileId) return;

        if (startThreadRequested) {
            dispatch(startThread({text: message}))
            return;
        }

        const threadId = thread?.id ?? null;
        dispatch(sendMessage({threadId, text: message ? message : null, file_id: fileId}));
        if(fileId) {
            setFileId(null);
        }
    };

    const handleStartNewThread = useCallback(() => {
        setStartThreadRequested(true);
    }, [dispatch]);

    const handleLoadMore = useCallback(() => {
        if (loadingMore || messages.length >= totalMessages) return;
        setPreventUpdateIfLoadMore(true);
        setLoadingMore(true);
        dispatch(refreshMessages({threadId: thread.id, offset, limit: 10}))
                .then(() => setOffset(prev=> prev + limit))
                .finally(() => setLoadingMore(false));

    }, [dispatch, loadingMore, thread, offset]);

    //TODO handle this case in another way
    useEffect(() => {
        const observer = new IntersectionObserver(
                (entries) => {
                    if (entries[0].isIntersecting && !loadingMore) {
                        handleLoadMore();
                    }
                },
                {threshold: 1.0}
        );

        if (loadMoreRef.current) {
            observer.observe(loadMoreRef.current);
        }

        return () => {
            if (loadMoreRef.current) observer.unobserve(loadMoreRef.current);
        };
    }, [isOpen, handleLoadMore, loadingMore]);

    useEffect(() => {
        const resetObserver = new IntersectionObserver(
                (entries) => {
                    if (entries[0].isIntersecting) {
                        resetLoadMore();
                    }
                },
                { threshold: 1.0 }
        );

        if (resetLoadMoreRef.current) {
            resetObserver.observe(resetLoadMoreRef.current);
        }

        return () => {
            if (resetLoadMoreRef.current) {
                resetObserver.unobserve(resetLoadMoreRef.current);
            }
        };
    }, [isOpen, resetLoadMoreRef, resetLoadMore]);

    const handleSubmit = () => {
        if (message.trim() || fileId) {
            handleSendMessage(message);
            setMessage('');
        }
    };

    const handleUploadFile = (file) => {
        if(!file) {
            setFileId(null);
            return;
        }
        const formData = new FormData();
        formData.append("image", file);
        dispatch(attachNewFile({formData})).then((response) => {
            if(response.payload) {
                const fileId = response.payload;
                setFileId(fileId)
            }
        })
    };

    return (<div className="support-chat-wrapper" ref={chatRef}>
        <div className="support-chat">
            <div className={`support-chat-toggle ${isOpen ? 'inactive' : 'active'}`}
                 onClick={toggleChat}>
                {hasNewMessages && <i className="unread-mark"></i>}
            </div>
            {isOpen && (
                    <div className="support-chat-content">
                        <div className="support-chat-header">
                            Online support
                        </div>
                        <div className="chat-message-body">
                            <div ref={resetLoadMoreRef}></div>

                            {groupedMessages.messages_by_day?.map(({date, messages}) => (
                                    <div key={date}>
                                        <div className="grouped-messages-date">{date}</div>
                                        <div className="grouped-messages-wrapper">
                                            {messages?.map((message, index) =>
                                                <SupportChatMessage
                                                        key={message.id || index}
                                                        message={message}
                                                        previousMessage={messages[index - 1]}
                                                        initials={initials}
                                                />
                                            )}
                                        </div>

                                    </div>
                            ))}
                            {loadingMore && <div className="support-chat-load-more">Messages loading...</div>}
                            <div ref={loadMoreRef}></div>
                        </div>
                        {supportRequestClosed && !startThreadRequested ? (
                                        <div className="finished-thread">
                                            Session ended.{" "}
                                            <a className="start-new-thread" onClick={handleStartNewThread}>
                                                Start new chat
                                            </a>
                                        </div>) :
                                <div className={`chat-message-input ${fileId && 'has-attachment'}`}>
                                    <div className="input-section">
                                        <input
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSubmit()}
                                                placeholder="Write a message..."
                                                className="message-input"
                                        />
                                        {(message.trim() || fileId) && (
                                                <a onClick={handleSubmit} className="send-message-btn"></a>
                                        )}
                                        <UploadFileComponent fileId={fileId} onUploadFile={handleUploadFile} />
                                    </div>
                                </div>}
                    </div>
            )}
        </div>
    </div>)
}
export default SupportChat;