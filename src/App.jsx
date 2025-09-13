import { useState,useCallback,useEffect,useRef } from 'react'

function App() {
  const [length,setlength]=useState(8)
  const [numallowed,setnumallowed]=useState(false)
  const [charallowed,setcharallowed]=useState(false)
  const [password,setpassword]=useState("")
  const passwordref=useRef(null)

  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(numallowed){
      str+="0123456789"
    }
    if(charallowed){
      str+="!@#$%^&*()_{}[]|<>'?"
    }
    for (let index = 1; index < length; index++) {
      let value=Math.floor(Math.random()*str.length+1)
      pass+=str.charAt(value)
    }
      setpassword(pass)

  },[length,numallowed,charallowed,setpassword])

  const copypasswordtoclipboard=()=>{
    passwordref.current?.select()
    window.navigator.clipboard.writeText(password)
  }

  useEffect(()=>{passwordGenerator()},
[length,numallowed,charallowed,setpassword,passwordGenerator])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-lg rounded-lg px-4 py-3 my-40 text-green-600 bg-gray-800'>

        <h1 className='text-white text-center my-3 text-xl'>Password Generator</h1>

      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text"
          value={password}
          className='outline-none w-full py-1 px-3 '
          placeholder='Password'
          readOnly
          ref={passwordref}
          />
          <button className='outline-none bg-green-500 text-white px-3 py-0.5 shrink-0'
          onClick={copypasswordtoclipboard}
          >Copy</button>
      </div>

      <div className='flex text-sm gap-x-6'>

        <div className='flex items-center gap-x-1'>
            <input type="range" min={6} max={50} 
            value={length}
            className='cursor-pointer' 
            onChange={(e)=>{setlength(e.target.value)}}
            /><label>Length : {length}/50</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked={charallowed}
          onChange={()=>{setcharallowed((prev)=>!prev)}}/>
          <label>Charactor</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked={numallowed}
          onChange={()=>{setnumallowed((prev)=>!prev)}}/>
          <label>Number</label>

        </div>

      </div>
      </div>
    </>
  )
}

export default App
