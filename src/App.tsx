import { useState, type ChangeEvent } from "react";
import "./App.css";
import emojify from "./utils/emojify";

function App() {
	let emojifyInput: string;
	let emojifyOutput = useState('');

	function onEmojify(){
		emojifyOutput = emojify(emojifyInput);
	}

	function onChangeInput(e: ChangeEvent){
		emojifyInput = e.currentTarget.value;
	}

	return (
		<>
			<header>
				<h1>🎺 EMOJIFY</h1>
			</header>
			<section>
				<textarea onChange={onChangeInput}></textarea>
				<textarea readOnly={true} value={emojifyOutput}></textarea>
				<button onClick={onEmojify}>Emojify!</button>
			</section>
		</>
	);
}

export default App;
