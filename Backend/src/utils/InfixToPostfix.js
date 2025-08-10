function priority(c){
    if(c=='^'){
        return 3;
    }
    else if(c=='*' || c=='/'){
        return 2;
    }
    else if(c=='+' || c=='-'){
        return 1;
    }
    else{
        return -1;
    }
}
function InfixToPostifx(s){
    console.log(s)
    if(s.length==0){
        return
    }
    let st=[]
    let postfix="";
    let i=0
    while(i<s.length){
        if('0'<=s[i] && s[i]<='9'){
            let number = "";
            while (i < s.length && ('0' <= s[i] && s[i] <= '9') || s[i]=='.') {
                number += s[i];
                i++;
            }
            postfix += number + " ";
        }
        else if(s[i]=='('){
            st.push(s[i]);
            i++;
        }
        else if(s[i]==')'){
            while(st.length!=0 && st[st.length-1]!='('){
                postfix+=st.pop() + " ";
            }
            st.pop();
            i++;
        }
        else{
              while(st.length!=0 && priority(s[i])<=priority(st[st.length-1])){
                postfix+=st.pop() + " ";
              }
              st.push(s[i]);
              i++;
        }
    }
    while(st.length!=0){
        postfix += st.pop() + " ";
    }
    return postfix
}
export {InfixToPostifx}