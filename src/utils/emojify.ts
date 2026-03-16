import emojiDictionaryRaw from "./emoji.json";

interface EmojiDictionary {
	[key:string]: string;
}

const emojiDictionary = (emojiDictionaryRaw as EmojiDictionary)

// sort the keys (emoji names) by the number of tokens (words) they contain,
// keys with more tokens coming before keys with fewer, this replaces the
// "biggest matches" first
const emojiNames = Object.keys(emojiDictionary).sort((a, b) => {
	return b.split(' ').length - a.split(' ').length;
});

// map the sorted emoji names to an array of object literals containing
// the emoji name and its associated regular expression (case insensitive `i`,
// word boundaries `\b` as found here https://stackoverflow.com/a/46942510)
const emojiMetadata = emojiNames.map((emojiName) => ({
	name: emojiName,
	emoji: emojiDictionary[emojiName],
	regEx: new RegExp(`\\b${emojiName}\\b`, "i")
}));

const emojify = (text: string): string => {
	// iterate over the sorted emoji names, applying each name's RegExp to the provided
	// input and replacing any matches with the emoji itself
	// NOTE: could use `Array.prototype.reduce()`, but it's less readable for little to no gain
	for (let index = 0; index < emojiMetadata.length; index++) {
		const emojiData = emojiMetadata[index];
		text = text.replace(emojiData.regEx,emojiData.emoji)
	}

	return text;
};

export default emojify;
