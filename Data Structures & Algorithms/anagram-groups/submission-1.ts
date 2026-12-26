class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const result = new Map<string, string[]>();
       for(const input of strs){
        const key = input.split('').sort().join('');

        if(!result.has(key)){
            result.set(key, []);
        }

        result.get(key)?.push(input);
       }

       return Array.from(result.values())
    }
}
