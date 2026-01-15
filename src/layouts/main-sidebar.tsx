import { NavLink, useLocation } from 'react-router-dom';

export default function MainSideBar() {
	const location = useLocation();
	return (
		<aside className='w-full md:w-64 bg-slate-900 text-white shrink-0'>
			<div className='p-4 border-b border-slate-700'>
				<h2 className='text-xl font-bold'>React</h2>
			</div>
			<nav className='flex flex-col p-2 space-y-1'>
				<NavLink
					to='/'
					end
					className={({ isActive }) =>
						`px-4 py-2 rounded transition ${
							isActive
								? 'bg-blue-600 text-white'
								: 'hover:bg-slate-800 text-slate-300'
						}`
					}
				>
					Home
				</NavLink>
				<NavLink
					to='/routing'
					className={({ isActive }) =>
						`px-4 py-2 rounded transition ${
							isActive || location.pathname.startsWith('/routing')
								? 'bg-blue-600 text-white'
								: 'hover:bg-slate-800 text-slate-300'
						}`
					}
				>
					Routing
				</NavLink>
				<NavLink
					to='/hooks'
					className={({ isActive }) =>
						`px-4 py-2 rounded transition ${
							isActive
								? 'bg-blue-600 text-white'
								: 'hover:bg-slate-800 text-slate-300'
						}`
					}
				>
					HooksSystem
				</NavLink>
				<NavLink
					to='/state'
					className={({ isActive }) =>
						`px-4 py-2 rounded transition ${
							isActive
								? 'bg-blue-600 text-white'
								: 'hover:bg-slate-800 text-slate-300'
						}`
					}
				>
					State Management
				</NavLink>
				<NavLink
					to='/global-state'
					className={({ isActive }) =>
						`px-4 py-2 rounded transition ${
							isActive
								? 'bg-blue-600 text-white'
								: 'hover:bg-slate-800 text-slate-300'
						}`
					}
				>
					Global State
				</NavLink>
				<NavLink
					to='/patterns'
					className={({ isActive }) =>
						`px-4 py-2 rounded transition ${
							isActive
								? 'bg-blue-600 text-white'
								: 'hover:bg-slate-800 text-slate-300'
						}`
					}
				>
					Patterns
				</NavLink>
			</nav>
		</aside>
	);
}
