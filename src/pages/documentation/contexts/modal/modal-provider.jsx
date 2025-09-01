"use client"

import {useEffect, useState} from "react";
import {getLocalStorageValue, removeLocalStorageValue, setLocalStorageValue} from "@pages/documentation/helpers/local-storage";
import {LocalStorageKeysEnum} from "@pages/documentation/constants/storage";
import {ModalContext} from "@pages/documentation/contexts/modal/modal-context";
import {SearchModal} from "@pages/documentation/components/modal/search/search";
import {ModalEnum} from "@pages/documentation/contexts/modal/modal-options";

export default function ModalProvider({children}){
    const [currentModal, setCurrentModal] = useState(null);

    useEffect(() => {
        const currentlyOpenedModal = getLocalStorageValue(LocalStorageKeysEnum.CurrentlyOpenedModal)

        if(currentlyOpenedModal?.modal){
            setCurrentModal(currentlyOpenedModal.modal)
        }
    }, [])

    useEffect(() => {
        if(currentModal) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [currentModal]);

    const onOpenModal = (modal) => {
        setCurrentModal(modal);
        setLocalStorageValue(LocalStorageKeysEnum.CurrentlyOpenedModal, {modal});
    }
    const onCloseModal = () => {
        setCurrentModal(null);
        removeLocalStorageValue(LocalStorageKeysEnum.CurrentlyOpenedModal);
        removeLocalStorageValue(LocalStorageKeysEnum.ContactUsModalFormData);
    }

    return (
        <ModalContext.Provider value={{onOpenModal, onCloseModal}}>
            {children}
            {currentModal === ModalEnum.Search && <SearchModal/>}
        </ModalContext.Provider>
    )
}