import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { selectUserSession } from '../selectors';
import { server } from '../bff';

export const useServerRequest = () => {
	const session = useSelector(selectUserSession);

	return useCallback(
		(operation, ...params) => {
			const request = ['register', 'authorize', 'fetchPost'].includes(operation)
				? params
				: [session, ...params];
			console.log('Session: ' + session);
			console.log('Request: ' + request);
			return server[operation](...request);
		},
		[session],
	);
};
