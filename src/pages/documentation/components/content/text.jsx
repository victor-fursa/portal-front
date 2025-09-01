export const TextContent = ({text}) => {
    return (
        <div
            className='indent-4 text-text-primary dark:text-text-content-dark text-[14px] not-italic font-light leading-[140%]'
            dangerouslySetInnerHTML={{ __html: text}}
        />
    )
}