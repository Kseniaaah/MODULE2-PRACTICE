export const getCommentsCount = (comments = [], postId) => {
	const postCommets = comments.filter(({ postId: commentPostId }) => commentPostId === postId);

	return postCommets.length;
;};
