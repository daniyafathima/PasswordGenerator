
import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*~{}"
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClip = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <>
      <h1 className="text-center text-white text-2xl font-semibold">
        Password Generator
      </h1>

      <div className="mx-auto my-8 w-full max-w-md rounded-lg bg-gray-700 px-4 py-4 text-yellow-800 shadow-md">
        <div className="mb-4 flex overflow-hidden rounded-lg shadow">
          <input
            type="text"
            value={password}
            placeholder="Password"
            ref={passwordRef}
            className="w-full px-3 py-2 outline-none bg-white text-gray-800"
            readOnly
          />
          <button onClick={copyPasswordToClip} className='outline-none text-white bg-blue-700 px-3 py-0.5 shrink-0' >copy</button>
        </div>
        <div className='flex text-sm gap-x-2' >
          <div className='flex items-center gap-x-1' >
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setLength(e.target.value) }}

            />
            <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1' >
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => { setNumberAllowed((prev) => !prev) }}
            />
            <label htmlFor='numberInput' >Numbers</label>
          </div>
          <div className='flex items-center gap-x-1' >
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="charInput"
              onChange={() => { setCharAllowed((prev) => !prev) }}
            />
            <label htmlFor='charInput' >Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
