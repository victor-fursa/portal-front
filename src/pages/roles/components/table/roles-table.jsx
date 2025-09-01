import Table from "@/*/component/ui/dynamic-table/Table.jsx";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import TableMobile from "@/*/component/ui/dynamic-table/TableMobile.jsx";
import { rolesTableColumnsConfig } from "@pages/roles/components/table/roles-table-columns-config.jsx";

const RolesTable = ({filters}) => {
    const roles = useSelector((state) => state.members.roles.list);

    const [data, setData] = useState(roles);

    const getRoles = useCallback( () => {
        const search = filters?.search || "";
        return roles?.filter(role => role.name.toLowerCase().includes(search.toLowerCase()));
    }, [filters]);



    useEffect(() => {
        setData( getRoles());
    }, [filters]);

    return (
            <div className="table-container position-relative hide-scrollbar">
                <div className="display-lg">
                    <Table columns={rolesTableColumnsConfig()}
                           emptyViewMessage={'No roles data yet'}
                           data={data}/>
                </div>
                <div className="display-sm">
                    <TableMobile columns={rolesTableColumnsConfig()}
                                 emptyViewMessage={'No roles data yet'}
                                 data={data}/>
                </div>
            </div>)

}
export default RolesTable;