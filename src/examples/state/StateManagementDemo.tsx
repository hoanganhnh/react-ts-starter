import { useState } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const StatusPattern = () => {
	const [status, setStatus] = useState<Status>('idle');

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setStatus('submitting');

		setTimeout(() => {
			if (Math.random() > 0.5) {
				setStatus('success');
			} else {
				setStatus('error');
			}
		}, 1500);
	};

	return (
		<div className='p-4 border rounded bg-white shadow-sm'>
			<h3 className='font-bold text-lg mb-2'>
				1. Declarative UI (Status Pattern)
			</h3>
			<p className='text-sm text-gray-600 mb-4'>
				Current Status:{' '}
				<span className='font-mono font-bold uppercase'>
					{status}
				</span>
			</p>

			{status === 'success' ? (
				<div className='text-green-600'>
					<p>Scuccesfully submitted!</p>
					<button
						onClick={() => setStatus('idle')}
						className='mt-2 text-sm underline'
					>
						Reset
					</button>
				</div>
			) : (
				<form
					onSubmit={handleSubmit}
					className='flex flex-col gap-2 max-w-sm'
				>
					<textarea
						disabled={status === 'submitting'}
						className='border p-2 rounded disabled:opacity-50'
						placeholder='Type message...'
					/>
					<button
						type='submit'
						disabled={status === 'submitting'}
						className='bg-blue-600 text-white py-2 rounded disabled:opacity-50'
					>
						{status === 'submitting' ? 'Sending...' : 'Send Message'}
					</button>
					{status === 'error' && (
						<p className='text-red-500 text-sm'>
							Something went wrong. Try again.
						</p>
					)}
				</form>
			)}
		</div>
	);
};

const GroupState = () => {
	const [position, setPosition] = useState({ x: 0, y: 0 });

	return (
		<div className='p-4 border rounded bg-white shadow-sm'>
			<h3 className='font-bold text-lg mb-2'>2. Grouping State</h3>
			<div
				onPointerMove={(e) => {
					const rect = e.currentTarget.getBoundingClientRect();
					setPosition({
						x: e.clientX - rect.left,
						y: e.clientY - rect.top,
					});
				}}
				className='relative h-40 bg-gray-100 border rounded cursor-crosshair overflow-hidden'
			>
				<div
					style={{
						position: 'absolute',
						left: position.x,
						top: position.y,
						width: 20,
						height: 20,
						background: 'red',
						borderRadius: '50%',
						transform: 'translate(-50%, -50%)',
						pointerEvents: 'none',
					}}
				/>
				<p className='absolute bottom-2 right-2 text-xs text-gray-500'>
					Move your mouse here. Pos: {Math.round(position.x)},{' '}
					{Math.round(position.y)}
				</p>
			</div>
		</div>
	);
};

const TemperatureInput = ({
	scale,
	temperature,
	onTemperatureChange,
}: {
	scale: 'c' | 'f';
	temperature: string;
	onTemperatureChange: (val: string) => void;
}) => {
	return (
		<fieldset className='border p-2 rounded my-2'>
			<legend className='text-sm font-semibold'>
				Enter temperature in{' '}
				{scale === 'c' ? 'Celsius' : 'Fahrenheit'}:
			</legend>
			<input
				value={temperature}
				onChange={(e) => onTemperatureChange(e.target.value)}
				className='border p-1 rounded w-full'
			/>
		</fieldset>
	);
};

const toCelsius = (fahrenheit: number) => ((fahrenheit - 32) * 5) / 9;
const toFahrenheit = (celsius: number) => (celsius * 9) / 5 + 32;

const tryConvert = (
	temperature: string,
	convert: (n: number) => number
) => {
	const input = parseFloat(temperature);
	if (Number.isNaN(input)) {
		return '';
	}
	const output = convert(input);
	const rounded = Math.round(output * 1000) / 1000;
	return rounded.toString();
};

const LiftingStateUp = () => {
	const [temperature, setTemperature] = useState('');
	const [scale, setScale] = useState<'c' | 'f'>('c');

	const handleCelsiusChange = (temperature: string) => {
		setScale('c');
		setTemperature(temperature);
	};

	const handleFahrenheitChange = (temperature: string) => {
		setScale('f');
		setTemperature(temperature);
	};

	const celsius =
		scale === 'f' ? tryConvert(temperature, toCelsius) : temperature;
	const fahrenheit =
		scale === 'c'
			? tryConvert(temperature, toFahrenheit)
			: temperature;

	return (
		<div className='p-4 border rounded bg-white shadow-sm'>
			<h3 className='font-bold text-lg mb-2'>3. Lifting State Up</h3>
			<p className='text-sm text-gray-600 mb-2'>
				The state represents the same data (temperature), so it is
				lifted to the parent component.
			</p>

			<div className='grid md:grid-cols-2 gap-4'>
				<TemperatureInput
					scale='c'
					temperature={celsius}
					onTemperatureChange={handleCelsiusChange}
				/>
				<TemperatureInput
					scale='f'
					temperature={fahrenheit}
					onTemperatureChange={handleFahrenheitChange}
				/>
			</div>
		</div>
	);
};

const StateManagementDemo = () => {
	return (
		<div className='space-y-6'>
			<h2 className='text-2xl font-bold'>Managing State</h2>
			<StatePattern />
			<GroupState />
			<LiftingStateUp />
		</div>
	);
};

const StatePattern = StatusPattern;

export default StateManagementDemo;
