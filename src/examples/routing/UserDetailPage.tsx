import { Link, useParams } from 'react-router-dom';

import { users } from './user-data';

const UserDetailPage = () => {
	const { id } = useParams();
	const user = users.find((u) => u.id === Number(id));

	return (
		<div className='p-4 border rounded bg-blue-50 mt-4'>
			<h3 className='text-lg font-bold'>
				User Detail (Dynamic Route)
			</h3>
			<p>User ID: {id}</p>
			<p>Name: {user ? user.name : 'Not Found'}</p>
			<Link
				to='/routing'
				relative='path'
				className='text-sm text-gray-500 hover:underline'
			>
				← Back to list
			</Link>
		</div>
	);
};

export default UserDetailPage;
