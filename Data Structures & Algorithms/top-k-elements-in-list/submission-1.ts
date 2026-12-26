class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {


        const map = new Map<number, number>();

        for(const input of nums){
            map.set(input, ((map.get(input) ?? 0) + 1) )
        }

        const entries = Array.from(map.entries());

        entries.sort((a,b) => b[1] - a[1])

        const topK = entries.slice(0,k);

        const final = topK.map(([num] )=> num)

return final
    }}