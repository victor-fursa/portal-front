import { string } from 'yup';

export const emailValidation = () =>
    string()
        .required('Email is required field')
        .trim()
        .matches(
            /^(([a-zA-Z0-9](?:[^<>()[\]\\.,:\s@"]*[a-zA-Z0-9])?(?:\.[^<>()[\]\\.,:\s@"]*[a-zA-Z0-9])*)|"(.+)")@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            'Invalid email'
        );

export const latinNameValidation = () =>
    string()
        .required('Name is required field')
        .max(100)
        .matches(/(^[a-z]{1,}[a-z.,'\-()\s]{0,}[a-z.\s]$)|(^.{0}$)/i, 'Name must contain text only');

