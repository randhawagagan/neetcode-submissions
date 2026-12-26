class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const result = new Map<string, string[]>();
       for(const input of strs){
        const key = this.getFrequency(input).join('#');

        if(!result.has(key)){
            result.set(key, []);
        }

        result.get(key).push(input);
       }

       return Array.from(result.values())
    }
    
     getFrequency(word:string): number[]{
        const count = new Array<number>(26).fill(0);

        for(const letter of word){
            const indexToBeFilled = letter.charCodeAt(0) - 'a'.charCodeAt(0);
            count[indexToBeFilled] += 1;
        }
        return count
    }
}
