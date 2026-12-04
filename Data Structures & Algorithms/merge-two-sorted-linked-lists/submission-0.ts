/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode {
        if (!list1 || !list2) {
            return list1 || list2;
        }
        const returnedHead = list1.val <= list2.val ? list1 : list2; // only storing a reference since that's the desired return.

        let cur = returnedHead; // our starting, moving pointer
        let other = cur === list1 ? list2 : list1; // our comparing pointer

        while (cur && other) {
            if (cur.next === null) { // ensures the lists are connected if cur ends first
                cur.next = other;
                break;
            } else {
                if (cur.next?.val > other.val) {
                    let temp = cur.next;
                    cur.next = other;
                    other = temp
                }
                cur = cur.next;
            }
        }


        return returnedHead;
    }
}
