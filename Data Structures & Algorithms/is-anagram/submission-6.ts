class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {

         if (s.length !== t.length) return false;
        const freq = new Map<string, number>();
    // const storage2 = new Map<string, number>();
            for(const char of s){
                    freq.set(char, (freq.get(char) ?? 0) + 1);
            }

           for(let char of t){
            const count = freq.get(char) ?? 0
            if(count === 0 ) return false;
           
            freq.set(char, count - 1);

           }

        
        return true;


        
    //  if (s.length !== t.length) return false;
    //     for(let [char, count] of freq){
    //        if(count === 0){}
    //     }
    //     return true;
    }
}
