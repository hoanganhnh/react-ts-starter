import { StateEffectDemo } from './StateEffectDemo';
import { ReducerDemo } from './ReducerDemo';
import { RefDemo } from './RefDemo';
import { MemoCallbackDemo } from './MemoCallbackDemo';

const HooksDemo = () => {
	return (
		<div className='space-y-8'>
			<h2 className='text-2xl font-bold'>React Hooks System</h2>

			<section>
				<StateEffectDemo />
			</section>

			<section>
				<ReducerDemo />
			</section>

			<section>
				<RefDemo />
			</section>

			<section>
				<MemoCallbackDemo />
			</section>
		</div>
	);
};

export default HooksDemo;
