import { Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';


const routePermissionMap = [
    {
        pathPrefix: '/members',
        entityType: 'user',
        requiredPermissions: ['/user/', '/user/list/']
    },
    {
        pathPrefix: '/roles',
        entityType: 'user',
        requiredPermissions: ['/user/', '/user/list/']
    },
    {
        pathPrefix: '/activity-log',
        entityType: 'user',
        requiredPermissions: ['/user/', '/user/list/']
    },
    {
        pathPrefix: '/limits',
        entityType: 'limits',
        requiredPermissions: ['/limits/']
    },
    {
        pathPrefix: '/payout',
        entityType: 'payout',
        requiredPermissions: ['/payout/']
    },
];

export const PermissionsLayout = () => {
    const location = useLocation();
    const profile = useSelector(state => state.profile);
    const accessRules = profile?.profile?.scope?.accessRules ?? [];
    const pathname = location.pathname;

    const required = routePermissionMap.find(({ pathPrefix }) =>
        pathname.startsWith(pathPrefix)
    );

    if (required) {


        const rule = accessRules.find(
            r => r.entityType === required.entityType
        );

        const hasPermission = rule?.permissions?.some(permission =>
            required.requiredPermissions.some(req => permission === req)
        );

        if (!hasPermission) {
            throw new Response('Not Found', {status: 404});
        }
    }

    return <Outlet />;
};