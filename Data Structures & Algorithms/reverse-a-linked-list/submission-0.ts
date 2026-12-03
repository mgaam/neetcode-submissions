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
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode {
        // to reverse a random node, you make it point to its previous
        // then move on to the next. So you need to maintain a pointer
        // to the current since it's next step's previous.
        if (!head) return head;
        let prev = null, next = null;
        while (head.next !== null) {
            next = head.next;
            head.next = prev;
            prev = head;
            head = next;
        }
        head.next = prev;
        return head;
    }
}
