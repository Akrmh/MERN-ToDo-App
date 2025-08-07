import React from 'react'

const Button = ({buttonText, type}) => {
  return (
     <button
     type={type}
         className="w-1/2 mx-auto text-blue text-xl border border-b-2
          border-blue/40 rounded-md hover:bg-blue hover:text-white">
          {buttonText}
        </button>
  )
}

export default Button