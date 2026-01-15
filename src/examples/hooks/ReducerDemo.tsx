import { useReducer } from 'react';

type State = { count: number; error: string | null };
type Action =
	| { type: 'increment' }
	| { type: 'decrement' }
	| { type: 'reset' }
	| { type: 'error'; payload: string };

const reducer = (state: State, action: Action): State => {
	switch (action.type) {
		case 'increment':
			return { ...state, count: state.count + 1, error: null };
		case 'decrement':
			if (state.count <= 0) {
				return { ...state, error: 'Cannot decrease below 0' };
			}
			return { ...state, count: state.count - 1, error: null };
		case 'reset':
			return { count: 0, error: null };
		case 'error':
			return { ...state, error: action.payload };
		default:
			return state;
	}
};

export const ReducerDemo = () => {
	const [state, dispatch] = useReducer(reducer, {
		count: 0,
		error: null,
	});

	return (
		<div className='p-4 border rounded shadow-sm bg-white text-black'>
			<h3 className='font-bold text-lg mb-2'>useReducer</h3>
			<p className='text-sm text-gray-600 mb-2'>
				Great for complex state logic or when next state depends on
				previous one.
			</p>

			<div className='flex gap-2 mb-2'>
				<button
					onClick={() => dispatch({ type: 'decrement' })}
					className='px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600'
				>
					-
				</button>
				<span className='text-xl font-mono w-8 text-center'>
					{state.count}
				</span>
				<button
					onClick={() => dispatch({ type: 'increment' })}
					className='px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600'
				>
					+
				</button>
				<button
					onClick={() => dispatch({ type: 'reset' })}
					className='ml-auto px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600'
				>
					Reset
				</button>
			</div>

			{state.error && (
				<div className='text-sm text-red-600 bg-red-50 p-2 rounded'>
					Error: {state.error}
				</div>
			)}
		</div>
	);
};
