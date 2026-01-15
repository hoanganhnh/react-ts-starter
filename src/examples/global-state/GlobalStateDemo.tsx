import { useState } from 'react';
import {
	TasksProvider,
	useTasks,
	useTasksDispatch,
} from './TaskContext';
import type { Task } from './TaskContext';

const AddTask = () => {
	const [text, setText] = useState('');
	const dispatch = useTasksDispatch();

	return (
		<div className='flex gap-2 mb-4'>
			<input
				placeholder='Add task...'
				value={text}
				onChange={(e) => setText(e.target.value)}
				className='border p-2 rounded flex-1'
			/>
			<button
				onClick={() => {
					if (text.trim()) {
						setText('');
						dispatch({
							type: 'added',
							id: Date.now(),
							text: text,
						});
					}
				}}
				className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
			>
				Add
			</button>
		</div>
	);
};

const TaskList = () => {
	const tasks = useTasks();
	return (
		<ul className='space-y-2'>
			{tasks.map((task) => (
				<li key={task.id}>
					<TaskItem task={task} />
				</li>
			))}
		</ul>
	);
};

const TaskItem = ({ task }: { task: Task }) => {
	const dispatch = useTasksDispatch();
	const [isEditing, setIsEditing] = useState(false);
	const [text, setText] = useState(task.text);

	let taskContent;

	if (isEditing) {
		taskContent = (
			<div className='flex gap-2 w-full'>
				<input
					value={text}
					onChange={(e) => setText(e.target.value)}
					className='border p-1 rounded flex-1'
				/>
				<button
					onClick={() => {
						setIsEditing(false);
						dispatch({
							type: 'changed',
							task: {
								...task,
								text: text,
							},
						});
					}}
					className='bg-green-500 text-white px-2 py-1 rounded text-sm'
				>
					Save
				</button>
			</div>
		);
	} else {
		taskContent = (
			<div className='flex gap-2 items-center w-full'>
				<span
					className={`flex-1 ${
						task.done ? 'line-through text-gray-400' : ''
					}`}
				>
					{task.text}
				</span>
				<button
					onClick={() => setIsEditing(true)}
					className='bg-yellow-500 text-white px-2 py-1 rounded text-sm'
				>
					Edit
				</button>
			</div>
		);
	}

	return (
		<div className='flex items-center gap-2 p-2 border rounded bg-white'>
			<input
				type='checkbox'
				checked={task.done}
				onChange={(e) => {
					dispatch({
						type: 'changed',
						task: {
							...task,
							done: e.target.checked,
						},
					});
				}}
			/>
			{taskContent}
			<button
				onClick={() => {
					dispatch({
						type: 'deleted',
						id: task.id,
					});
				}}
				className='bg-red-500 text-white px-2 py-1 rounded text-sm'
			>
				Delete
			</button>
		</div>
	);
};

const GlobalStateDemo = () => {
	return (
		<TasksProvider>
			<div className='space-y-4 max-w-lg mx-auto md:mx-0'>
				<h2 className='text-2xl font-bold'>
					Global State Management
				</h2>
				<p className='text-gray-600'>
					This Todo list manages state using{' '}
					<code className='bg-gray-100 px-1'>Context</code> +{' '}
					<code className='bg-gray-100 px-1'>useReducer</code>. The
					state is lifted to a Context Provider, accessible by any
					child component.
				</p>

				<div className='p-4 bg-gray-50 border rounded'>
					<AddTask />
					<TaskList />
				</div>
			</div>
		</TasksProvider>
	);
};

export default GlobalStateDemo;
