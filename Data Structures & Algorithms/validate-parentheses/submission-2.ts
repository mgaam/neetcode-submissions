class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        // the date brackets open in, is the reverse order they're closed
        // Stacks are a DS used for reversing since it's LIFO.
        // we can use a stack and pop whenever we see a closing bracket
        // (after checking the last item is the matching opening one)
        let stack = [];
        let bracketDictionary = {
            '}': '{',
            ']': '[',
            ')': '('
        }
        for (const bracket of s) {
            // if it's a closing bracket, pop if the top is the matching
            // opener.
            if (Object.hasOwn(bracketDictionary, bracket)) {
                if (stack.at(-1) === bracketDictionary[bracket]) {
                    stack.pop()
                } else {
                    return false;
                }
            } else{
                stack.push(bracket);
            }
        }
        return stack.length === 0;
    }
}
