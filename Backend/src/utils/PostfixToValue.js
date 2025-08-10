function PostfixToValue(postfix) {
    console.log(postfix)
    postfix=postfix.trim().split(' ')
    console.log(postfix)
    if (postfix.length === 0) {
        return;
    }

    let st = [];
    const regex=/\d/
    for (let i = 0; i < postfix.length; i++) {
        let c = postfix[i];

        if (regex.test(c)) {
            st.push(Number(c));
        } else {
            let b = st.pop();
            let a = st.pop();
            let result;

            if (c === '+') {
                result = a + b;
            } else if (c === '-') {
                result = a - b;
            } else if (c === '*') {
                result = a * b;
            } else if (c === '/') {
                result = a / b;
            } else if (c === '^') {
                result = Math.pow(a, b);
            }

            st.push(result);
        }
    }

    return st.pop();
}

export { PostfixToValue };
