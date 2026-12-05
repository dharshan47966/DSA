
var resultingString = function(s) {
    let stack = [];

    for (let ch of s) {
        if (stack.length > 0) {
            let top = stack[stack.length - 1];

            let diff = Math.abs(
                ch.charCodeAt(0) - top.charCodeAt(0)
            );

            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }

        stack.push(ch);
    }

    return stack.join("");
};
