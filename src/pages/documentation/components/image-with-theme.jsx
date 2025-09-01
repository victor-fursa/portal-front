import {Image} from "react-bootstrap";

const ImageWithTheme = ({
    width,
    height,
    lightSrc,
    darkSrc,
    lightClass,
    darkClass,
    alt,
    priority = false,
}) => (
    <>
        <Image
            width={width}
            height={height}
            src={lightSrc}
            alt={alt}
            className={`dark:hidden ${lightClass}`}
        />
        <Image
            width={width}
            height={height}
            src={darkSrc}
            alt={alt}
            className={`hidden dark:block ${darkClass}`}
        />
    </>
);

export default ImageWithTheme;