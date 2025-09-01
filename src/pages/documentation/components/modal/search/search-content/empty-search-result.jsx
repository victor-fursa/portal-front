import ImageWithTheme from "@pages/documentation/components/image-with-theme";

export const EmptySearchResult = () => (
    <div className='w-full flex flex-col items-center pt-[139px]'>
        <h1 className='text-text-primary dark:text-text-content-dark text-center text-[18px] not-italic font-semibold leading-[140%] mb-2'>
            We couldn't find any results for your search
        </h1>
        <p className='text-text-primary dark:text-text-content-dark text-center text-[14px] not-italic font-light leading-[140%]'>
            You can try searching for different keywords.
        </p>
        <ImageWithTheme
            width={873}
            height={873}
            lightSrc='/assets/documentation/empty-search-result.svg'
            darkSrc='/assets/documentation/empty-search-result.svg'
            lightClass='size-[291px] min-w-[291px]'
            darkClass='size-[291px] min-w-[291px]'
            alt='empty-search-preview'
            priority={true}
        />
    </div>
)