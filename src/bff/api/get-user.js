import { transformUser } from "../transformers";

export const getUser = async (loginTofind) =>
	fetch(`http://localhost:3005/users?login=${encodeURIComponent(loginTofind)}`)
		.then((loadedUser) => loadedUser.json())
		.then(
			([loadedUser]) => loadedUser && transformUser(loadedUser));
