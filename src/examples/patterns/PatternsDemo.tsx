import React, { useState, useEffect } from 'react';
import type { ReactNode, ComponentType, FC } from 'react';

function withLogger<T extends object>(
	WrappedComponent: ComponentType<T>
) {
	return (props: T) => {
		useEffect(() => {
			console.log('Component rendered with props:', props);
		}, [props]);

		return <WrappedComponent {...props} />;
	};
}

const SimpleButton: FC<{ label: string; onClick: () => void }> = ({
	label,
	onClick,
}) => (
	<button
		onClick={onClick}
		className='bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600'
	>
		{label}
	</button>
);

const ButtonWithLogger = withLogger(SimpleButton);

const UserListPresentation: FC<{
	users: string[];
	isLoading: boolean;
}> = ({ users, isLoading }) => {
	if (isLoading) return <div>Loading users...</div>;
	return (
		<ul className='list-disc pl-5'>
			{users.map((u) => (
				<li key={u}>{u}</li>
			))}
		</ul>
	);
};

const UserListContainer = () => {
	const [users, setUsers] = useState<string[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// fetch
		setTimeout(() => {
			setUsers(['John Doe', 'Jane Smith', 'Alice Johnson']);
			setLoading(false);
		}, 1000);
	}, []);

	return <UserListPresentation users={users} isLoading={loading} />;
};

const ToggleContext = React.createContext<{
	on: boolean;
	toggle: () => void;
} | null>(null);

const Toggle = ({ children }: { children: ReactNode }) => {
	const [on, setOn] = useState(false);
	const toggle = () => setOn(!on);

	return (
		<ToggleContext.Provider value={{ on, toggle }}>
			<div className='flex flex-col items-start gap-2 border p-2 rounded max-w-xs'>
				{children}
			</div>
		</ToggleContext.Provider>
	);
};

const ToggleOn = ({ children }: { children: ReactNode }) => {
	const context = React.useContext(ToggleContext);
	return context?.on ? (
		<div className='text-green-600 font-bold'>{children}</div>
	) : null;
};

const ToggleOff = ({ children }: { children: ReactNode }) => {
	const context = React.useContext(ToggleContext);
	return context?.on ? null : (
		<div className='text-red-500'>{children}</div>
	);
};

const ToggleButton = () => {
	const context = React.useContext(ToggleContext);
	return (
		<button
			onClick={context?.toggle}
			className={`px-3 py-1 rounded text-white ${
				context?.on ? 'bg-red-500' : 'bg-green-500'
			}`}
		>
			{context?.on ? 'Turn Off' : 'Turn On'}
		</button>
	);
};

Toggle.On = ToggleOn;
Toggle.Off = ToggleOff;
Toggle.Button = ToggleButton;

const PatternsDemo = () => {
	const [count, setCount] = useState(0);

	return (
		<div className='space-y-8'>
			<h2 className='text-2xl font-bold'>React Patterns</h2>

			<section className='p-4 border rounded bg-white'>
				<h3 className='font-bold text-lg mb-2'>
					1. HOC (Higher-Order Component)
				</h3>
				<p className='text-sm text-gray-600 mb-2'>
					Check console logs when clicking.
				</p>
				<ButtonWithLogger
					label={`Clicked ${count} times`}
					onClick={() => setCount((c) => c + 1)}
				/>
			</section>

			<section className='p-4 border rounded bg-white'>
				<h3 className='font-bold text-lg mb-2'>
					2. Container / Presentational
				</h3>
				<UserListContainer />
			</section>

			<section className='p-4 border rounded bg-white'>
				<h3 className='font-bold text-lg mb-2'>
					3. Compound Components
				</h3>
				<p className='text-sm text-gray-600 mb-2'>
					Flexible composition usage.
				</p>

				<Toggle>
					<Toggle.Off>The system is OFF</Toggle.Off>
					<Toggle.On>The system is ON</Toggle.On>
					<Toggle.Button />
				</Toggle>
			</section>
		</div>
	);
};

export default PatternsDemo;
