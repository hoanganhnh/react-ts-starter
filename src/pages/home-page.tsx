import { Link } from 'react-router-dom';

const HomePage = () => (
	<div className='p-8 max-w-2xl mx-auto text-center'>
		<div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-left'>
			<LinkCard
				to='/routing'
				title='1. Routing'
				desc='SPA, Dynamic Routes, Nested Routes'
			/>
			<LinkCard
				to='/hooks'
				title='2. Hooks'
				desc='useState, useEffect, useMemo, etc.'
			/>
			<LinkCard
				to='/state'
				title='3. State Management'
				desc='Declarative, Lifting State Up'
			/>
			<LinkCard
				to='/global-state'
				title='4. Global State'
				desc='Context API + useReducer'
			/>
			<LinkCard
				to='/patterns'
				title='5. Patterns'
				desc='HOC, Compound Components'
			/>
		</div>
	</div>
);

const LinkCard = ({
	to,
	title,
	desc,
}: {
	to: string;
	title: string;
	desc: string;
}) => (
	<Link
		to={to}
		className='block p-4 border rounded hover:border-blue-500 hover:shadow-md transition bg-white'
	>
		<h3 className='font-bold text-lg text-gray-900'>{title}</h3>
		<p className='text-gray-600 text-sm'>{desc}</p>
	</Link>
);

export default HomePage;
