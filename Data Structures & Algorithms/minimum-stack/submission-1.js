class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = []; // this is what allows getMin() to run in O(1) time but it adds a O(n) space to the solution.
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val);
        // we only save the min value so far in out minStack
        this.minStack.push(
            this.minStack.length > 0 ? 
            Math.min(val, this.minStack.at(-1)) : val
        )
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack.pop();
        this.minStack.pop()
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack.at(-1);
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.minStack.at(-1);
    }
}
