import { useState, useActionState, startTransition, type ChangeEvent } from "react";
import "./App.css";
import emojify from "./utils/emojify";

function App() {
	const [input, setInput] = useState("");
	const [output, action] = useActionState(emojifyAction, input);

	function emojifyAction(prevInput: string, input: string) {
		return emojify(input);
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
					placeholder="Type something here"
				/>
				<div>▼</div>
				<button  onClick={() => startTransition(() => action(input))}>Emojify!</button>
				<div>▼</div>
				<textarea value={output} disabled={true} />
			</section>
		</>
	);
}

export default App;
