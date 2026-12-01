class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations: string[]): number {
        // in the end I'll return the sum of all items in the scores array
        // So I can iterate all at the end, or save an O(n) operation
        // by maintaining a running sum as we add more records.
        const scores = [];
        let sum = 0;

        for (const operation of operations) {
            switch (operation) {
                case '+':
                    scores.push(scores.at(-1) + scores.at(-2));
                    sum += scores.at(-1);
                    break;
                case 'D':
                    scores.push(scores.at(-1) * 2);
                    sum += scores.at(-1);
                    break;
                case 'C':
                    sum -= scores.pop();
                    break;
                default:
                    const num = Number(operation);
                    scores.push(num);
                    sum += num;
            }
        }

        return sum;
    }
}
