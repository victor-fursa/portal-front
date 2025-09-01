import { useEffect, useMemo, useCallback } from "react";
import { NavigationContext } from "@pages/documentation/contexts/navigation/navigation-context";
import { useCurrentNavigation, useRouterNavigate } from "@pages/documentation/helpers/navigation";
import { useDocumentation } from "@pages/documentation/helpers/use-documentation.js";

export const NavigationProvider = ({ children }) => {
    const { searchParams: { activeOptionId } } = useCurrentNavigation();
    const navigate = useRouterNavigate();
    const { documentation, loading, error } = useDocumentation();

    // Safe resolver: parent or first child
    const resolveOptionId = useCallback((targetId) => {
        return documentation.reduce((currentOptionId, parentOption) => {
            const { id: parentId, options, description, tableData, diagramsData, codeData } = parentOption;

            if (parentId === targetId) {
                if (description || tableData || diagramsData || (codeData && codeData.length)) {
                    return parentId;
                } else {
                    const firstChildOptionId = options?.[0]?.id;
                    if (firstChildOptionId) {
                        return firstChildOptionId;
                    }
                }
            }

            const childOption = options?.find(({ id }) => id === targetId);
            if (childOption) {
                return childOption.id;
            }

            return currentOptionId;
        }, targetId);
    }, [documentation]);

    // Navigate to resolved ID (if loaded)
    const onChangeActiveOptionId = useCallback((id) => {
        if (!loading && documentation.length > 0) {
            const resolved = resolveOptionId(id);
            navigate("activeOptionId", resolved);
        }
    }, [loading, documentation, resolveOptionId, navigate]);

    useEffect(() => {
        if (!loading && documentation.length > 0) {
            const resolved = resolveOptionId(activeOptionId);
            if (resolved && resolved !== activeOptionId) {
                navigate("activeOptionId", resolved);
            }
        }
    }, [loading, documentation, activeOptionId, resolveOptionId, navigate]);

    const activeParentOptionData = useMemo(() => {
        if (loading || !documentation.length || !activeOptionId) return {};
        return documentation.find(({ id, options }) =>
            id === activeOptionId || options?.some(({ id }) => id === activeOptionId)
        ) ?? {};
    }, [activeOptionId, documentation, loading]);

    const activeOptionData = useMemo(() => {
        if (loading || !documentation.length || !activeOptionId) return {};
        return documentation.reduce((data, parentOption) => {
            if (parentOption.id === activeOptionId) return parentOption;
            const child = parentOption.options?.find(({ id }) => id === activeOptionId);
            return child || data;
        }, {});
    }, [activeOptionId, documentation, loading]);

    return (
        <NavigationContext.Provider value={{
            activeOptionId: activeOptionId ?? null,
            setActiveOptionId: onChangeActiveOptionId,
            activeParentOptionData,
            activeOptionData,
            loading,
            error,
        }}>
            {children}
        </NavigationContext.Provider>
    );
};