export const nullifyEmptyStrings = (obj) => {
    Object.keys(obj).forEach(key => {
        if (obj[key] === '') {
            obj[key] = null;
        }
    });
    return obj;
}

export const stripEmptyProps = (obj) => {
    return Object.entries(obj).reduce((acc, [key, value]) => {
        if (value !== '' && value != null) {
            acc[key] = value;
        }
        return acc;
    }, {});
}

export const  deleteEmptyProps = (obj) => {
    Object.keys(obj).forEach(key => {
        if (obj[key] === '' || obj[key] == null) {
            delete obj[key];
        }
    });
    return obj;
}