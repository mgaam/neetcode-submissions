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
     This solution is fine but it skipped my mind that I already have 
     a previous pointer so no need to worry about going out of bounds.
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
    */
    reverseList(head: ListNode | null): ListNode {
        let prev = null, next = null;
        while (head !== null) {
            next = head.next;
            head.next = prev;
            prev = head;
            head = next;
        }
        return prev;
    }
}
