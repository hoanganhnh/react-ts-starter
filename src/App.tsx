import { Routes, Route } from 'react-router-dom';
import RoutingDemo from './examples/routing/RoutingDemo';
import HooksDemo from './examples/hooks/HooksDemo';
import StateManagementDemo from './examples/state/StateManagementDemo';
import GlobalStateDemo from './examples/global-state/GlobalStateDemo';
import PatternsDemo from './examples/patterns/PatternsDemo';
import MainSideBar from './layouts/main-sidebar';
import HomePage from './pages/home-page';

function MainLayout({ children }: { children: React.ReactNode }) {
	return (
		<main className='flex-1 p-6 overflow-auto'>
			<div className='max-w-4xl mx-auto'>{children}</div>
		</main>
	);
}

function App() {
	return (
		<div className='flex flex-col md:flex-row min-h-screen bg-gray-50 text-gray-900 font-sans'>
			<MainSideBar />

			<MainLayout>
				<Routes>
					<Route path='/' element={<HomePage />} />
					<Route path='/routing/*' element={<RoutingDemo />} />
					<Route path='/hooks' element={<HooksDemo />} />
					<Route path='/state' element={<StateManagementDemo />} />
					<Route path='/global-state' element={<GlobalStateDemo />} />
					<Route path='/patterns' element={<PatternsDemo />} />
				</Routes>
			</MainLayout>
		</div>
	);
}

export default App;
