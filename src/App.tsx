import { useState, type ChangeEvent } from "react";
import "./App.css";
import emojify from "./utils/emojify";

function App() {
	const [input, setInput] = useState("");
	const [output, setOutput] = useState("");

	function onEmojify(){
		setOutput(emojify(input));
	}

	function onChangeInput(e: ChangeEvent<HTMLTextAreaElement>){
		setInput(e.currentTarget.value);
	}

	return (
		<>
			<header>
				<h1>🎺 EMOJIFY</h1>
			</header>
			<section>
				<textarea
					value={input}
					onChange={onChangeInput}
					placeholder="Type here, then Emojify!"
				/>
				<textarea value={output} />
				<button onClick={onEmojify}>Emojify!</button>
			</section>
		</>
	);
}

export default App;
