export interface PronunciationDictionaryRule {
    stringToReplace: string;
    type: "phoneme" | "alias";
    phoneme?: string;
    alphabet?: "ipa" | "cmu-arpabet";
    alias?: string;
}
