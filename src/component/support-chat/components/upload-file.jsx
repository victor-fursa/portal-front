import { useEffect, useRef, useState } from "react";
import Icon from "@/*/component/ui/icon/icon.jsx";
import Loader from "@/*/component/ui/loader/Loader.jsx";
import {toast} from "react-toastify";

const UploadFileComponent = ({onUploadFile, fileId}) => {
    const fileInputRef = useRef(null);
    const [error, setError] = useState("");
    const [uploadedFile, setUploadedFile] = useState(null);

    const handleIconClick = () => {
        fileInputRef.current.click();
    };
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const maxSizeInBytes = 5 * 1024 * 1024;
            if (file.size > maxSizeInBytes) {
                setError("File size should not exceed 5 MB.");
                toast.error("File size should not exceed 5 MB.");
                setUploadedFile(null);
                event.target.value = null;
                return;
            }

            setError("");
            setUploadedFile(file);
            onUploadFile(file)
        }
    };
    useEffect(() => {
        if (!fileId) setUploadedFile(null)
    }, [fileId])

    const resetUploadedFile = () => {
        setError("");
        setUploadedFile(null);
        onUploadFile(null)
    }


    return (<div className="upload-support-chat-container">
        {uploadedFile && fileId && <a className="attach-file">
            <Icon name="image" className="attach-file-icon"/>
            <div onClick={resetUploadedFile} ><Icon name="close" className="remove-icon"/></div>
        </a>}
        {uploadedFile && !fileId && <Loader size={24}/>}
        {!uploadedFile && !fileId && <a onClick={handleIconClick} className="attach-file"><Icon name="file"/></a>}
        <input type="file"
               accept="image/jpeg, image/png, image/gif, image/webp"
               ref={fileInputRef}
               hidden
               onChange={handleFileChange}
        />
        {uploadedFile && (
                <div className="upload-file-name">
                    {uploadedFile.name}
                </div>
        )}
    </div>);
}
export default UploadFileComponent;