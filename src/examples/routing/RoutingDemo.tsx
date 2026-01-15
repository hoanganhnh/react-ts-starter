import { Routes, Route, Link } from 'react-router-dom';

import UserListPage from './UserListPage';
import UserDetailPage from './UserDetailPage';
import LoginPage from './LoginPage';
import DashboardLayout from './layout';

const DashboardOverviewPage = () => (
	<p>Welcome to your Dashboard Overview.</p>
);

const DashboardSettingsPage = () => (
	<p>Manage your preferences here.</p>
);

const RoutingDemo = () => {
	return (
		<div className='space-y-6'>
			<h2 className='text-2xl font-bold'>Routing & React Router</h2>

			<div className='flex gap-4 border-b pb-4'>
				<Link
					to='/routing'
					className='px-3 py-1 bg-gray-200 rounded hover:bg-gray-300'
				>
					Home Routing
				</Link>
				<Link
					to='login'
					className='px-3 py-1 bg-gray-200 rounded hover:bg-gray-300'
				>
					Login
				</Link>
			</div>

			<Routes>
				<Route path='/' element={<UserListPage />} />
				<Route path='/user/:id' element={<UserDetailPage />} />
				<Route path='/login' element={<LoginPage />} />

				{/* Nested Routes */}
				<Route path='/dashboard' element={<DashboardLayout />}>
					<Route index element={<DashboardOverviewPage />} />
					<Route
						path='settings'
						element={<DashboardSettingsPage />}
					/>
				</Route>
			</Routes>
		</div>
	);
};

export default RoutingDemo;
