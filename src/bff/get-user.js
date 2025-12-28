export const getUser = async (loginTofind) =>
	fetch(`http://localhost:3005/users?login=${loginTofind}`).then(
		(loadedUser) => loadedUser.json(),
	).then(([loadedUser]) => loadedUser);
