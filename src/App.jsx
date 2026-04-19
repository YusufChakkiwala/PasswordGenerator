import React, { useState ,useCallback , useEffect , useRef} from 'react'



function App() {
  const [length , setLength] = useState(8)
  const [numberAllowed , setNumberAllowed] = useState(false)
  const [charAllowed , setCharAllowed] = useState(false)
  const [password , setPassword] = useState("")

  const passwordRef = useRef(null);





  const passwordGenerator = useCallback(() => {

    let  pass = ""
    let  str = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"   //This is a container of password

    if(numberAllowed) str += '0123456789'  // If numberallowed it can add numbers in password container

    if(charAllowed) str +='!@#$%^&*-_+=[]{}~`'  //if charallowed it can add characters in password container


    for ( let i =0 ; i<= length;i++){     
      let char = Math.floor(Math.random()*str.length + 1)  // it can randomly pick the index no.  from the password container array.length time.

      pass += str.charAt(char)
        // it convert index no. into the element of char
    }

    setPassword(pass)

  }, [length ,numberAllowed, charAllowed,setPassword ])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(() => {

    passwordGenerator()

  },[length,numberAllowed,charAllowed,passwordGenerator])

  
  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-amber-200'>
    <h1 className='text-white text-center'>Password Generator</h1>
    
    <div className='flex shadow rounded-lg overflow-hidden mb-4'>
      <input
      type='text'
      value={password}
      className='outline-none w-full py-1 px-3 bg-amber-50 text-black '
      placeholder='password'
      readOnly
      ref={passwordRef}
       />

      <button onClick={copyPasswordToClipboard} className='hover:bg-blue-300  Outline-none bg-blue-700 text-amber-50 px-3 py-0.5 shrink-0'>Copy</button>

</div>
    <div className='flex text-sm gap-x-2'>
      <div className='flex items-center gap-x-1'>

        <input 
          type="range"
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e) => {setLength(e.target.value)}}
        />
        <label>length:{length}</label>
      </div>

      <div className='flex items-center gap-x-1'>
        <input 
          type="checkbox"
          defaultChecked={numberAllowed}
          id='numberInput'
          onChange={() => {
            setNumberAllowed((prev) => !prev);
          }}
        />
        <label htmlFor='numberInput'>Numbers</label>
      </div>

      <div className='flex items-center gap-x-1'>
        <input 
          type="checkbox"
          defaultChecked={charAllowed}
          id='characterInput'
          onChange={() => {
            setCharAllowed((prev) => !prev);
          }}
        />
        <label htmlFor='characterInput'>Characters</label>
      </div>
    </div>
</div>
    
    
    
      
    </>
  )
}

export default App
