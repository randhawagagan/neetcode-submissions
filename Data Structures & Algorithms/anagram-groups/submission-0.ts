class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groups = new Map<string, string[]>();

        for(const input of strs){
            const key = input.split('').sort().join('');

            if(!groups.has(key)){
                groups.set(key, []);
            }
            groups.get(key).push(input);
        }
        return Array.from(groups.values())
    }
}
