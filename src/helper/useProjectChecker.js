import { useMemo } from "react";
import { PROJECT_HEADER } from "@/*/paths.config.js";

const useProjectChecker = (projectName) => {
    return useMemo(() => PROJECT_HEADER === projectName, [projectName]);
};

export default useProjectChecker;