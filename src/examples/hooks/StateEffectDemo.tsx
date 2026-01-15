import { useState, useEffect } from 'react';

export const StateEffectDemo = () => {
	const [count, setCount] = useState(0);
	const [data, setData] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (count > 0) {
			// eslint-disable-next-line
			setLoading(true);
			const timer = setTimeout(() => {
				setData(`Fetched data for count: ${count}`);
				setLoading(false);
			}, 800);

			return () => clearTimeout(timer);
		}
	}, [count]);

	return (
		<div className='p-4 border rounded shadow-sm bg-white text-black'>
			<h3 className='font-bold text-lg mb-2'>useState & useEffect</h3>
			<div className='flex items-center gap-4 mb-4'>
				<button
					onClick={() => setCount((c) => c + 1)}
					className='px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600'
				>
					Increment: {count}
				</button>
				<button
					onClick={() => setCount(0)}
					className='px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600'
				>
					Reset
				</button>
			</div>

			<div className='text-gray-700'>
				{loading ? (
					<span className='text-orange-500'>Loading data...</span>
				) : (
					<span>
						{data || 'No data fetched yet. Increment count to fetch.'}
					</span>
				)}
			</div>
		</div>
	);
};
