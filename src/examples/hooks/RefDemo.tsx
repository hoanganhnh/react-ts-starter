import { useRef, useState } from 'react';

export const RefDemo = () => {
	const inputRef = useRef<HTMLInputElement>(null);
	const countRef = useRef(0);
	const [, setRenderCount] = useState(0);

	const focusInput = () => {
		inputRef.current?.focus();
	};

	const incrementRef = () => {
		countRef.current += 1;
		console.log('Ref value:', countRef.current);
	};

	return (
		<div className='p-4 border rounded shadow-sm bg-white text-black'>
			<h3 className='font-bold text-lg mb-2'>useRef</h3>

			<div className='mb-4'>
				<p className='font-semibold text-sm'>
					Case 1: Accessing DOM elements
				</p>
				<div className='flex gap-2 mt-1'>
					<input
						ref={inputRef}
						type='text'
						placeholder='Focus me...'
						className='border p-1 rounded'
					/>
					<button
						onClick={focusInput}
						className='px-2 py-1 bg-purple-500 text-white rounded text-sm hover:bg-purple-600'
					>
						Focus Input
					</button>
				</div>
			</div>

			<div>
				<p className='font-semibold text-sm'>
					Case 2: Mutable value (no re-render)
				</p>
				<p className='text-gray-600 text-sm mb-2'>
					Clicking "Increment Ref" changes the value in memory but
					DOES NOT re-render. Check console for value updates.
				</p>
				<div className='flex items-center gap-4'>
					<button
						onClick={incrementRef}
						className='px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700'
					>
						Increment Ref (Log)
					</button>
					<button
						onClick={() => setRenderCount((c) => c + 1)}
						className='px-3 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600'
					>
						Force Re-render
					</button>
				</div>
				<p className='mt-2 text-sm'>
					Value (in console): Check DevTools
				</p>
			</div>
		</div>
	);
};
