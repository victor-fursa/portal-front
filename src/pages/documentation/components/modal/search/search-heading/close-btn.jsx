import {useContext, useEffect} from "react";
import {ModalContext} from "@pages/documentation/contexts/modal/modal-context";
import ImageWithTheme from "@pages/documentation/components/image-with-theme";

export const CloseSearchModalBtn = () => {
    const {onCloseModal} = useContext(ModalContext);

    useEffect(() => {
        function onKeyup(e) {
            if (e.key === "Escape") {
                onCloseModal();
            }
        }
        window.addEventListener("keyup", onKeyup);
        return () => window.removeEventListener("keyup", onKeyup);
    }, []);

    return (
        <div className='flex gap-5 items-center text-text-primary dark:text-text-primary-dark text-[16px] not-italic font-normal leading-[26px] tracking-[-0.16px]'>
            ESC to close
            <button className='outline-none border-none cursor-pointer' onClick={onCloseModal}>
                <ImageWithTheme
                    width={24}
                    height={24}
                    lightSrc='/assets/documentation/xmark.svg'
                    darkSrc='/assets/documentation/xmark-dark.svg'
                    lightClass='size-6 min-w-6'
                    darkClass='size-6 min-w-6'
                    alt='close-btn'
                />
            </button>
        </div>
    )
}