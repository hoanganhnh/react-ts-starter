import * as React from 'react';

const expensiveCalculation = (num: number) => {
	console.log('Calculating...');
	for (let i = 0; i < 10000000; i++) {
		//
	}
	return num * 2;
};

const Child = ({ onClick }: { onClick: () => void }) => {
	console.log('Child Rendered');
	return (
		<button
			onClick={onClick}
			className='px-3 py-1 bg-teal-500 text-white rounded hover:bg-teal-600 text-sm'
		>
			Click Child (Logged)
		</button>
	);
};

export const MemoCallbackDemo = () => {
	const [count, setCount] = React.useState(0);
	const [todos, setTodos] = React.useState<string[]>([]);
	const [dark, setDark] = React.useState(false);

	const calculation = expensiveCalculation(count);

	const addTodo = () => {
		setTodos((t) => [...t, 'New Todo']);
	};

	const themeStyles = {
		backgroundColor: dark ? '#333' : '#FFF',
		color: dark ? '#FFF' : '#333',
		padding: '1rem',
		borderRadius: '0.5rem',
		border: '1px solid #ccc',
	};

	return (
		<div style={themeStyles}>
			<h3 className='font-bold text-lg mb-2'>
				useMemo & useCallback
			</h3>

			<div className='mb-4 space-y-2'>
				<div className='flex gap-2 items-center'>
					<button
						onClick={() => setCount((c) => c + 1)}
						className='px-2 py-1 bg-blue-500 text-white rounded text-sm'
					>
						Increment Count ({count})
					</button>
					<span className='text-sm'>
						Calculated Value (Slow): {calculation}
					</span>
				</div>

				<div className='flex gap-2 items-center'>
					<button
						onClick={() => setDark((prev) => !prev)}
						className='px-2 py-1 bg-gray-500 text-white rounded text-sm'
					>
						Toggle Theme
					</button>
					<span className='text-sm'>
						Check console logs for re-renders!
					</span>
				</div>
			</div>

			<div className='border-t pt-2 mt-2'>
				<h4 className='font-bold text-sm mb-1'>
					Child Component using useCallback
				</h4>
				<Child onClick={addTodo} />
				<p className='mt-1 text-sm'>Todos: {todos.length}</p>
			</div>
		</div>
	);
};
