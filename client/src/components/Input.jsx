import React from 'react'

const Input = ({type, id, placeholder, value, onChange}) => {
  return (

        <input
            type={type}
            id={id}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="h-9 p-3 outline-none border border-b-2 border-blue/40 rounded-md 
            focus:outline focus:outline-blue/40 focus:outline-offset-2"
            />
    
  )
}

export default Input