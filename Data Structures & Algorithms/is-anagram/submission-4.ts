class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const storage1 = new Map<string, number>();
    const storage2 = new Map<string, number>();
        for(let char of s){
            storage1.set(char, (storage1.get(char) ?? 0) + 1);
        }

           for(let char of t){
         storage2.set(char, (storage2.get(char) ?? 0) + 1);
        }
     if (s.length !== t.length) return false;
        for(let [char, count] of storage1){
            if(storage2.get(char) !== count){
             return false;
            }
        }
        return true;
    }
}
