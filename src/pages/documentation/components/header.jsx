import {ThemeSwitcher} from "@pages/documentation/components/theme-switcher";
import ImageWithTheme from "@pages/documentation/components/image-with-theme";
import {FalseSearchInput} from "@pages/documentation/components/false-search-input";
import {isExist} from "@pages/documentation/helpers/common";
import Logo from "@/*/component/logo/logo.jsx";

const Header = () => (
    <header className="border-b border-b-border-light dark:border-b-border-dark py-3 w-full h-[74px]">
        <div className="w-full max-w-[calc(100%_-_96px)] mx-auto flex items-center justify-between">
            <div className='p-[8px] dark:bg-bg-light-gray rounded-xl'>
                <div className='max-w-[136px]'>
                    <Logo />
                </div>
            </div>
            <div className="flex items-center gap-6">
                <FalseSearchInput/>
                <div className="flex gap-3 items-center">
                    <ThemeSwitcher>
                        <ImageWithTheme
                            width={24}
                            height={24}
                            lightSrc='/assets/documentation/moon.svg'
                            darkSrc='/assets/documentation/sun.svg'
                            lightClass='w-6 min-w-6 h-6'
                            darkClass='w-6 min-w-6 h-6'
                            alt='theme-switcher'
                        />
                    </ThemeSwitcher>
                </div>
            </div>
        </div>
    </header>
);

export default Header;
