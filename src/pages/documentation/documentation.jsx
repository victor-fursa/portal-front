import tailwindHref from "./docs-tailwind.css?url";
import Header from "@pages/documentation/components/header.jsx";
import {Content} from "@pages/documentation/components/content/content.jsx";
import {Suspense, useEffect} from "react";
import {NavigationProvider} from "@pages/documentation/contexts/navigation/navigation-provider.jsx";
import {ThemeProvider} from "@pages/documentation/contexts/theme-provider.jsx";
import ModalProvider from "@pages/documentation/contexts/modal/modal-provider.jsx";
import Sidebar from "@pages/documentation/components/sidebar/sidebar.jsx";
import ProjectStyle from "@/*/component/chip/project-style.jsx";

export const Documentation = () => {
    const projectStyle = ProjectStyle()
    useEffect(() => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = tailwindHref;
        link.dataset.source = "tailwind-dynamic";
        document.head.appendChild(link);

        return () => {
            const el = document.head.querySelector('link[data-source="tailwind-dynamic"]');
            if (el) el.remove();
        };
    }, []);

    return (
        <div
            className={`flex h-full flex-col bg-bg-white dark:bg-bg-dark ` + projectStyle }
        >
        <Suspense>
            <ThemeProvider>
                <NavigationProvider>
                    <ModalProvider>
                    <>
                        <Header/>
                        <main className="flex h-[calc(100vh_-_74px)]">
                            <Sidebar/>
                            <Content/>
                        </main>
                    </>
                    </ModalProvider>
                </NavigationProvider>
            </ThemeProvider>
        </Suspense>
        </div>
        );
}
