import {useContext, useEffect, useRef} from "react";
import {NavigationContext} from "@pages/documentation/contexts/navigation/navigation-context";
import {TitleContent} from "@pages/documentation/components/content/title";
import {SubTitleContent} from "@pages/documentation/components/content/subtitle";
import {TableContent} from "@pages/documentation/components/content/table";
import {TextContent} from "@pages/documentation/components/content/text";
import {CodeContent} from "@pages/documentation/components/content/code";
import {DiagramContent} from "@pages/documentation/components/content/diagram";
import {Intro} from "@pages/documentation/components/content/intro";
import {motion, AnimatePresence} from "framer-motion";
import {useDocumentation} from "@pages/documentation/helpers/use-documentation.js";
import Loader from "@/*/component/ui/loader/Loader.jsx";

export const Content = () => {
    const parentRef = useRef(null);
    const {activeOptionId, activeOptionData, activeParentOptionData} = useContext(NavigationContext);
    const {title, description} = activeParentOptionData;
    const {text, subTitle, tableData, codeData, afterTableText, diagramsData} = activeOptionData;
    const { documentation, loading, error } = useDocumentation();

    useEffect(() => {
        parentRef.current.scrollTo(0, 0);
    }, [parentRef, activeOptionId]);

    return (
        <AnimatePresence mode="wait">
            <motion.section
                key={activeOptionId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: .2 }}
                className='flex flex-col gap-5 flex-[1] p-[36px_48px] overflow-y-scroll'
                ref={parentRef}
            >
                {!activeOptionId && <Intro/>}
                {activeOptionId && loading && !title && <Loader />}
                {title && <TitleContent title={title}/>}
                {description && <TextContent text={description}/>}
                {subTitle && <SubTitleContent subTitle={subTitle}/>}
                {text && <TextContent text={text}/>}
                {tableData && <TableContent {...tableData}/>}
                {afterTableText && <TextContent text={afterTableText}/>}
                {codeData && codeData.map((codeDataItem, index) => <CodeContent key={index} {...codeDataItem}/>)}
                {diagramsData && diagramsData.map((diagramDataItem, index) => <DiagramContent key={index} {...diagramDataItem}/>)}
            </motion.section>
        </AnimatePresence>
    )
};
