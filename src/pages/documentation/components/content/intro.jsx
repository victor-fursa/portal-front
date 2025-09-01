import {Image} from "react-bootstrap";
import ProjectName from "@/*/component/chip/project-name.jsx";

export const Intro = () => {
    const projectName = ProjectName();
    const advantages = [
        {
            icon: '/assets/documentation/lock-alt.svg',
            altIcon: 'lock-alt',
            title: 'Authentication',
            description: 'All API requests must be authenticated using API credentials linked to your ' + projectName + ' account. This ensures secure and controlled access to your data and services.',
        },
        {
            icon: '/assets/documentation/refresh-circle.svg',
            altIcon: 'refresh-circle',
            title: 'Versioning',
            description: projectName + ' supports version control through version suffixes in API endpoint URLs. This approach ensures stability and smooth transitions when updates are released.',
        },
        {
            icon: '/assets/documentation/update-alt.svg',
            altIcon: 'update-alt',
            title: 'Response handling',
            description: 'Each API request to ' + projectName + ' returns a structured response confirming receipt and processing status, so you can handle outcomes programmatically and reliably.',
        },
    ];

    return (
        <div className="intro">
            <h1 className='whitespace-pre-wrap text-[36px] not-italic font-semibold leading-[125%] text-black dark:text-white mb-5'>
                <span className='dark:text-white'>Welcome
                    to <br/>{projectName} API Explorer</span></h1>
            <div className="flex gap-5 mb-[64px]">
                <div className='flex-1'>
                    <p className='mb-2 text-[14px] not-italic font-light leading-[160%] text-text-primary dark:text-text-content-dark'>
                        Integrate and manage a robust, flexible payments infrastructure with {projectName}’s Payments APIs.
                        Whether
                        you're processing online or in-person transactions, our suite of APIs empowers you with:
                    </p>
                    <ul className='mb-4 text-[14px] not-italic font-light leading-[160%] text-text-primary dark:text-text-content-dark'>
                        <li>⦁ Online and in-store payment acceptance</li>
                        <li>⦁ Support for multiple payment methods</li>
                        <li>⦁ Payment terminal management</li>
                        <li>⦁ Seamless payouts to users or vendors</li>
                    </ul>
                    <p className='mb-2 text-[14px] not-italic font-light leading-[160%] text-text-primary dark:text-text-content-dark'>
                        Platform APIs <br/> Use {projectName}’s Platform APIs to create tailored, scalable financial
                        experiences:
                    </p>
                    <ul className='mb-4 text-[14px] not-italic font-light leading-[160%] text-text-primary dark:text-text-content-dark'>
                        <li>⦁ Build complete payment flows for peer-to-peer marketplaces, gig economy apps, crowdfunding
                            platforms, and more.
                        </li>
                        <li>⦁ Launch your own branded card program with our fully customizable card issuing solution.
                        </li>
                    </ul>
                </div>
                <div className="hidden flex-1 max-w-[436px] xl:block">
                    {/*<Image*/}
                    {/*    src='/assets/documentation/main-banner.webp'*/}
                    {/*    alt='main-banner'*/}
                    {/*    width={436}*/}
                    {/*    height={308}*/}
                    {/*    className='object-contain w-full'*/}
                    {/*/>*/}
                </div>
            </div>
            <div className="flex gap-6 mb-[64px]">
                {advantages.map(({icon, altIcon, title, description}) => (
                    <div key={title} className='flex flex-col gap-4 flex-1 max-w-[300px]'>
                        <Image
                            src={icon}
                            alt={altIcon}
                            width={40}
                            height={40}
                            className='size-10 min-w-10'
                        />
                        <h2 className='text-[20px] not-italic font-semibold leading-[130%] tracking-[-0.8px] text-black dark:text-white mb-1'>
                            <span className='dark:text-white'>{title}</span>
                        </h2>
                        <p className='text-[14px] not-italic font-light leading-[140%] text-text-primary dark:text-text-content-dark'>
                            {description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}