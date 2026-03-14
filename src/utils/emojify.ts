import emojiDictionary from "./emoji.json";

interface EmojiDictionary {
	[key:string]: string;
}

const emojify = (text: string): string => {
	let result: string[] = [];
	
	// iterate the tokenized text
	if(text){
		text.split(' ').map(token => {
			if((emojiDictionary as EmojiDictionary)[token.toLowerCase()]){
				result.push((emojiDictionary as EmojiDictionary)[token.toLowerCase()])
			} else {
				result.push(token);
			}
		})
	}

	// check for the existence of the emoji

	// code that emojifies the text using the emojis in emoji.json
	return result.join(' ');
};

export default emojify;
