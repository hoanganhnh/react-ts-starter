import { useNavigate } from 'react-router-dom';
import * as React from 'react';

const LoginPage = () => {
	const navigate = useNavigate();
	const [isLoggingIn, setIsLoggingIn] = React.useState(false);

	const handleLogin = () => {
		setIsLoggingIn(true);
		// API call
		setTimeout(() => {
			setIsLoggingIn(false);
			navigate('/routing/dashboard');
		}, 1000);
	};

	return (
		<div className='p-4 border rounded bg-green-50'>
			<h3 className='text-lg font-bold'>Login (useNavigate)</h3>
			<p className='mb-2'>
				Click login to be redirected to Dashboard.
			</p>
			<button
				onClick={handleLogin}
				disabled={isLoggingIn}
				className='px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50'
			>
				{isLoggingIn ? 'Logging in...' : 'Login'}
			</button>
		</div>
	);
};

export default LoginPage;
