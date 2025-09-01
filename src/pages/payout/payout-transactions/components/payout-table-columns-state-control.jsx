import { useDispatch, useSelector } from "react-redux";
import { useCallback, useMemo } from "react";
import { toggleColumn, updateColumns } from "@slices/tablesConfigSlice.js";
import TableColumnsVisibilityToggle
    from "@/*/component/ui/table-column-visibility-toggle/TableColumnsVisibilityToggle.jsx";


const PayoutTableColumnsStateControl = () => {
    const dispatch = useDispatch();
    //TODO storageTableKey outside and make reusable component for another tables usage
    const storageTableKey = "payout_transactions";
    const options = useSelector((state) => state.tableConfig[storageTableKey]) ?? [];

    const parsedOptions = useMemo(
            () => options
                    .filter(option => !option.pinned && option.id !== 'action')
                    .map((option) => ({ ...option, selected: option.visible })),
            [options]
    );

    const onSelectionChange = useCallback(
            (option) => {
                dispatch(toggleColumn({ storageTableKey, columnId: option.id }));
                dispatch(updateColumns());
            },
            [dispatch]
    );

    return <TableColumnsVisibilityToggle options={parsedOptions}
                                         label="Columns"
                                         placeholder="Select"
                                         onSelectionChange={onSelectionChange}/>

}
export default PayoutTableColumnsStateControl;