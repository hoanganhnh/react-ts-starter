import { createContext, useContext, useReducer } from 'react';
import type { ReactNode, Dispatch } from 'react';

export type Task = {
	id: number;
	text: string;
	done: boolean;
};

type State = {
	tasks: Task[];
};

type Action =
	| { type: 'added'; id: number; text: string }
	| { type: 'changed'; task: Task }
	| { type: 'deleted'; id: number };

const TasksContext = createContext<State | null>(null);
const TasksDispatchContext = createContext<Dispatch<Action> | null>(
	null
);

const tasksReducer = (tasks: Task[], action: Action): Task[] => {
	switch (action.type) {
		case 'added': {
			return [
				...tasks,
				{ id: action.id, text: action.text, done: false },
			];
		}
		case 'changed': {
			return tasks.map((t) => {
				if (t.id === action.task.id) {
					return action.task;
				}
				return t;
			});
		}
		case 'deleted': {
			return tasks.filter((t) => t.id !== action.id);
		}
		default: {
			throw new Error('Unknown action');
		}
	}
};

const initialTasks: Task[] = [
	{ id: 0, text: 'Learn React Context', done: true },
	{ id: 1, text: 'Master useReducer', done: false },
	{ id: 2, text: 'Build a Global State App', done: false },
];

export const TasksProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

	return (
		<TasksContext.Provider value={{ tasks }}>
			<TasksDispatchContext.Provider value={dispatch}>
				{children}
			</TasksDispatchContext.Provider>
		</TasksContext.Provider>
	);
};

// eslint-disable-next-line
export const useTasks = () => {
	const context = useContext(TasksContext);
	if (!context)
		throw new Error('useTasks must be used within TasksProvider');
	return context.tasks;
};

// eslint-disable-next-line
export const useTasksDispatch = () => {
	const context = useContext(TasksDispatchContext);
	if (!context)
		throw new Error(
			'useTasksDispatch must be used within TasksProvider'
		);
	return context;
};
