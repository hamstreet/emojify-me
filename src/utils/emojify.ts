import emojiDictionaryRaw from "./emoji.json";

interface EmojiDictionary {
	[key:string]: string;
}

const emojiDictionary = (emojiDictionaryRaw as EmojiDictionary)

const emojify = (text: string): string => {

	// sort the keys (emoji names) by the number of tokens (words) they contain,
	// keys with more tokens coming before keys with fewer, this replaces the
	// "biggest match" first
	const emojiNames = Object.keys(emojiDictionary).sort((a, b) => {
		return b.split(' ').length - a.split(' ').length;
	});

	// iterate over the sorted emoji names, replacing any occurrences of them
	// with their associated emoji
	for (let index = 0; index < emojiNames.length; index++) {
		const emojiName = emojiNames[index];
		const emoji = emojiDictionary[emojiName];

		// create a RegExp for case insensitive (i), word boundaries (\b) replace
		// (lifted from https://stackoverflow.com/a/46942510)
		// ISSUE: non-performant with large emoji dictionary
		const regEx = new RegExp(`\\b${emojiName}\\b`, "i");
		text = text.replace(regEx,emoji)
	}

	return text;
};

export default emojify;
