import { Link, NavLink, Outlet } from 'react-router-dom';

const DashboardLayout = () => (
	<div className='border-2 border-dashed border-purple-300 p-4 mt-4'>
		<h3 className='text-xl font-bold text-purple-700'>
			Dashboard Layout (Parent)
		</h3>
		<nav className='flex gap-4 my-2 border-b pb-2'>
			<NavLink
				to='.'
				end
				className={({ isActive }) =>
					isActive ? 'font-bold text-cyan-600' : 'text-gray-600'
				}
			>
				Overview
			</NavLink>
			<NavLink
				to='settings'
				className={({ isActive }) =>
					isActive ? 'font-bold text-blue-600' : 'text-gray-600'
				}
			>
				Settings
			</NavLink>
			<Link to='..' relative='path' className='ml-auto text-red-500'>
				Logout
			</Link>
		</nav>
		<div className='bg-purple-50 p-4 min-h-[100px]'>
			<Outlet />
		</div>
	</div>
);

export default DashboardLayout;
