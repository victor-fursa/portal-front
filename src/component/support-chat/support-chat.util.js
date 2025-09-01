import moment from "moment/moment.js";

export const getInitials = (name) => {
    if (!name) return;
    const words = name.trim().split(/\s+/);

    return words.length >= 2
            ? (words[0][0] + words[1][0]).toUpperCase()
            : words.length === 1
                    ? words[0].slice(0, 2).toLowerCase()
                    : "";
};

export const groupMessagesByDay = (messages) => {
    const groupedMessages = {};

    const today = moment().startOf('day');
    const yesterday = moment().subtract(1, 'days').startOf('day');

    messages.forEach(message => {
        const messageDate = moment.unix(message.created_at);

        let label;
        if (messageDate.isSame(today, 'day')) {
            label = 'Today';
        } else if (messageDate.isSame(yesterday, 'day')) {
            label = 'Yesterday';
        } else {
            label = messageDate.format('YYYY-MM-DD');
        }

        if (!groupedMessages[label]) {
            groupedMessages[label] = [];
        }
        groupedMessages[label].push(message);
    });
    return {
        messages_by_day: Object.keys(groupedMessages).map(date => ({
            date: date,
            messages: groupedMessages[date]
        }))
    };
}