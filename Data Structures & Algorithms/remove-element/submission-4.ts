class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */

    /** Notes
     * The commented out solution below is buggy because nums.length is
     * calculated in the for loop on every iteration, and splice shifts
     * the elements on the right of the removed item to the left. So,
     * something like nums = [3, 3, 2, 3] and val = 3 will result in
     * [3, 2] at the end. The solution is to either iterate backwards
     * (since after splice shifts to the left your index will be at 
     * an item you already processed and you can safely decrement) or
     * to iterate forward but decrement the index after splicing so 
     * when the loop increments it, you don't skip the item that was
     *  just shifted left.
     */
    // removeElement(nums: number[], val: number): number {
    //     for (let i = 0; i < nums.length; i++) {
    //         if (nums[i] === val) {
    //             nums.splice(i,1);
    //         }
    //     }
    //     return nums.length;
    // }
    
    /** Notes
     * Solution below has time complexity of O(n^2) because each splice
     * is at worst O(n) due to shifting. Space complexity is O(1) 
     * since no auxillary space is used.
     */
    // removeElement(nums: number[], val: number): number {
    //     for (let i = 0; i < nums.length; i++) {
    //         if (nums[i] === val) {
    //             nums.splice(i,1);
    //             i--;
    //         }
    //     }
    //     return nums.length;
    // }

    /** Notes
     * The solution below is O(2n) = O(n) time for looping through 
     * nums once then looping over temp once.
     * Space complexity is O(n) because of the temp array.
     * This is better than the solution above since time is almost always
     * more important than space, especially when time is inefficient 
     * like O(n^2).
     
    removeElement(nums: number[], val: number): number {
        let temp = [];
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] !== val) temp.push(nums[i]);
        }
        for (let i = 0; i < temp.length; i++) {
            nums[i] = temp[i];
        }
        return temp.length
    }
    */

    /** Notes
     * The solution below is O(n) time for looping through 
     * nums once then looping over temp once. And space complexity
     * of O(1) since it's an in-place solution.
     * It is optimal in terms of time and space complexity but not cleanest
     * 
    removeElement(nums: number[], val: number): number {
        let i = 0, j = 0;
        // two pointer solution for true in-place solution.
        while (i < nums.length && j < nums.length) {
            if (nums[i] !== val) { // move both pointers till first sighting of val
            i++;
        } else { 
            // pointer i is waiting at a val now, keep moving pointer j only.
            if (j <= i) {
                j = i+1;
                continue; // check if out of bounds.
            }
            if (nums[j] != val) {
                // pointer j found the first non-val ahead, swap.
                nums[i] = nums[j];
                nums[j] = val;
                i++;
            }
            j++;
        }
    }
    return i;
    }
}
        */

/** Notes
     * The solution below is O(n) time for looping through 
     * nums once then looping over temp once. And space complexity
     * of O(1) since it's an in-place solution.
     * It is much cleaner than the solution above. Things that clicked:
     * 
     * 1. When you are building a portion of the array you want to keep 
     * in a two-pointer problem, keep a pointer at the next index
     * you will fill, and only advance it when necessary.
     * 
     * 2. You don't need to swap.
     * 
     * 3. stop thinking about moving unwanted elements out of the way and
     * start thinking about building the portion of the array that you
     * want to keep.
     * Your original solution approaches the problem from the first
     * perspective. The recommended solution approaches it from the
     * second.
     * 
     * 4. You don't need two pointers that both start at zero. 
     * Your i pointer represents the position where the next valid element 
     * should go. Your j pointer represents the element you're currently
     * inspecting. You can express this more naturally by making j the
     * loop variable and letting i advance only when you find a valid
     * element.
     * */
    removeElement(nums: number[], val: number): number {
        let i = 0;
        // i always points at the next spot in the portion of the array
        // we want to keep
        for (let j = 0; j < nums.length; j++) {
            if (nums[j] !== val) {
                nums[i] = nums[j];
                i++;
            }
        }
        return i;
    }
}