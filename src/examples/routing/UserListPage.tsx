import { Link } from 'react-router-dom';
import { users } from './user-data';

const UserListPage = () => (
	<div className='p-4 border rounded bg-gray-50'>
		<h3 className='text-lg font-bold'>User List</h3>
		<ul className='list-disc pl-5'>
			{users.map((user) => (
				<li key={user.id}>
					<Link
						to={`user/${user.id}`}
						className='text-blue-600 hover:underline'
					>
						{user.name}
					</Link>
				</li>
			))}
		</ul>
	</div>
);

export default UserListPage;
