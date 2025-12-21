import { getUsers } from "./get-users";

export const getUser = async (loginTofind) => {
	const users = await getUsers();

	return users.find(({ login }) => login === loginTofind);
};
