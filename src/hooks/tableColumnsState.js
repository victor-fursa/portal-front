import { useState, useEffect, useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { updateTableConfig } from "@slices/tablesConfigSlice.js";

/**
 * Hook `useTableColumnsState` manages the configuration and state of table columns in a Redux store.
 *
 * Functionality:
 * - `tableColumns`: Stores the list of columns used to build the table.
 * - `columnsState`: Tracks the state of each column (e.g., visibility).
 * - `storageTableKey`: A key that identifies and retrieves a saved table configuration in the Redux store.
 *
 */
export const useTableColumnsState = (storageTableKey, initialColumns = []) => {
    if (!storageTableKey) {
        throw new Error("storageTableKey must be set in useTableColumnsState");
    }

    const dispatch = useDispatch();
    const columnsState = useSelector((state) => state.tableConfig[storageTableKey]);

    const parseColumnsConfig = useCallback(
            (columns) => columns?.map((col) => ({ id: col.id, name: col.name, pinned: col.pinned, visible: true })),
            []
    );

    const filterColumnsByVisibility = useCallback((columns, columnsState) => {
        const visibleColumnsSet = new Set(columnsState.filter(col => col.visible).map(col => col.id));
        return columns.filter(col => visibleColumnsSet.has(col.id) );
    }, []);

    const tableColumns = useMemo(() => {
        return columnsState
                ? filterColumnsByVisibility(initialColumns, columnsState)
                : initialColumns;
    }, [initialColumns, columnsState]);

    useEffect(() => {

        const missingIds = initialColumns.filter(initialColumn =>
                !columnsState?.some(column => column.id === initialColumn.id)
        );

        if (!columnsState && initialColumns.length || missingIds?.length > 0) {
            dispatch(updateTableConfig({ [storageTableKey]: parseColumnsConfig(initialColumns) }));
        }
    }, [columnsState, initialColumns]);



    return { tableColumns };
};
