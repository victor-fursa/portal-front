import {TextContent} from "@pages/documentation/components/content/text";

export const TableContent = ({text, headers, content}) => (
    <>
        {text && <TextContent text={text}/>}
        <div
            className='rounded-[8px] border-[0.5px] border-table-border dark:border-table-border-dark'>
            <table
                className='border-separate [border-spacing:0px] rounded-[8px] w-full'>
                <thead>
                <tr>
                    {headers.map(header => (
                        <td key={header}
                            className='bg-table-header-bg dark:table-header-bg-dark border-[0.5px] border-table-border dark:border-table-border-dark first:rounded-tl-[8px] last:rounded-tr-[8px] p-[10px_12px] text-text-primary dark:text-text-content-dark text-[16px] not-italic font-medium leading-[24px]'>
                            {header}
                        </td>
                    ))}
                </tr>
                </thead>
                <tbody>
                {content.map((rowData, rowIndex) => (
                    <tr key={rowIndex} className={`${rowIndex === content.length  - 1 ? 'group' : ''}`}>
                        {rowData.map((cellData, cellIndex) => (
                            <td key={`${rowIndex}-${cellIndex}`}
                                dangerouslySetInnerHTML={{
                                    __html: cellData
                                }}
                                className={`whitespace-pre-wrap group-last:first:rounded-bl-[8px] group-last:last:rounded-br-[8px] overflow-hidden bg-table-body-bg dark:bg-table-body-bg-dark border-[0.5px] border-table-border dark:border-table-border-dark border-collapse p-[10px_12px] text-table-body-text dark:text-table-body-text-dark text-[14px] not-italic font-normal leading-[140%]`}>
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    </>
)