import {TextContent} from "@pages/documentation/components/content/text";
import ImageWithTheme from "@pages/documentation/components/image-with-theme";

export const DiagramContent = ({text, diagram}) =>  (
    <>
        {text && <TextContent text={text}/>}
        <div
            className='syntax flex flex-col gap-2.5 p-4 rounded-[8px] border border-table-border dark:border-table-border-dark bg-table-body-bg dark:table-body-bg-dark'>
            <ImageWithTheme
                width={1000}
                height={1000}
                lightSrc={diagram.light}
                darkSrc={diagram.dark}
                lightClass={`w-full  object-contain`}
                darkClass={`w-full object-contain`}
                alt='diagram'
            />
        </div>
    </>
);