

import { useQuery } from '@tanstack/react-query'
import { useAuth } from './useAuth';
import useAxiosSecure from './useAxiosSecure';

const useRole = () => {
    const { user, loading } = useAuth()
    const axiosSecure = useAxiosSecure()

    const { data: role = 'user', isLoading: isRoleLoading } = useQuery({
        enabled: !loading && !!user?.email,
        queryKey: ['role', user?.email],
        queryFn: async () => {
            const { data } = await axiosSecure(`/user/role/${user.email}`);
            return data?.role || 'user';
        },
    });

    //   return { role, isRoleLoading }
    return [role, isRoleLoading]
};

export default useRole;