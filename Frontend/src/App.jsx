import React, { useRef, useState } from 'react'
const App = () => {
  const inputRef=useRef(null)
  const [answer,setAnswer]=useState()

  async function Calculate(){
    const {data}= await axios.post('http://localhost:4444/calculate',{expression:inputRef.current.value})
    console.log(data)
    setAnswer(data)
  }
  return (
    <div>
      <input ref={inputRef} type='text' placeholder='Enter the expression...'
        style={{width:790,height:50,fontSize:25}}
        ></input>
        {answer>=0 && <p>Result= {answer}</p>}
      <div style={{marginTop:2}}>
        <button onClick={()=>inputRef.current.value+='('}>(</button>
        <button onClick={()=>inputRef.current.value+=')'}>)</button>
        <button onClick={()=>inputRef.current.value+='!'}>n!</button>
        <button onClick={()=>inputRef.current.value=inputRef.current.value.substr(0,inputRef.current.value.length-1)}>⬅</button>
      </div>
      <div>
        <button onClick={()=>inputRef.current.value+='7'}>7</button>
        <button onClick={()=>inputRef.current.value+='8'}>8</button>
        <button onClick={()=>inputRef.current.value+='9'}>9</button>
        <button onClick={()=>inputRef.current.value+='+'}>+</button>
      </div>
      <div>
        <button onClick={()=>inputRef.current.value+='4'}>4</button>
        <button onClick={()=>inputRef.current.value+='5'}>5</button>
        <button onClick={()=>inputRef.current.value+='6'}>6</button>
        <button onClick={()=>inputRef.current.value+='-'}>-</button>
      </div>
      <div>
        <button onClick={()=>inputRef.current.value+='1'}>1</button>
        <button onClick={()=>inputRef.current.value+='2'}>2</button>
        <button onClick={()=>inputRef.current.value+='3'}>3</button>
        <button onClick={()=>inputRef.current.value+='*'}>x</button>
      </div>
      <div>
        <button onClick={()=>inputRef.current.value+='.'}>.</button>
        <button onClick={()=>inputRef.current.value+='0'}>0</button>
        <button onClick={()=>inputRef.current.value=''}>CE</button>
        <button onClick={()=>inputRef.current.value+='/'}>/</button>
      </div>
      <button style={{marginTop:0,height:70,display:'flex',alignItems:'center'}}onClick={()=>Calculate()}>Calculate</button>
    </div>
  )
}

export default App
