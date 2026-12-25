class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const freq = new Map<string, number>();
    // const storage2 = new Map<string, number>();
        for(let char of s){
            freq.set(char, (freq.get(char) ?? 0) + 1);
        }

           for(let char of t){
            if(!freq.has(char)){
                return false;
            }
            freq.set(char, (freq.get(char)) - 1);

           }

        for(let [char, count] of freq){
            if(count !== 0){
                return false
            }
        }
        return true;


        
    //  if (s.length !== t.length) return false;
    //     for(let [char, count] of freq){
    //        if(count === 0){}
    //     }
    //     return true;
    }
}
