import React, { useEffect, useState } from 'react'

function Calc_button(props) {
    const [backgroundGradient, setBackgroundGradient] = useState(
        'linear-gradient(90deg,rgba(212, 150, 227, 1) 0%, rgba(19, 60, 242, 1) 100%)'
    )
    const [boxShadow, setBoxShadow] = useState('2px 3px 15px 0px rgba(7, 7, 7, 0.82)')
    const [fontColor, setFontColor] = useState('white')
  return (
    <div 
    style={{
        width: '60px',
        height: '60px',
        borderRadius: '10px',
        backgroundImage: `${backgroundGradient}`,
        boxShadow: `${boxShadow}`,
        color: `${fontColor}`,
        textAlign:'center',
        alignContent:'center',
        fontSize:'40px',   
    }}
    
    onMouseEnter={()=>{
        setBackgroundGradient(
        "linear-gradient(90deg,rgba(255, 255, 0, 1) 0%, rgba(219, 217, 143, 1) 100%)"    
        )
        setBoxShadow(
            '2px 3px 15px 0px rgba(242, 178, 99, 0.82)'
        )
        setFontColor('rgba(56, 55, 55, 1)')
    }}
    onMouseLeave={()=>{
        setBackgroundGradient(
            "linear-gradient(90deg,rgba(212, 150, 227, 1) 0%, rgba(19, 60, 242, 1) 100%)"
        )
        setBoxShadow(
            '2px 3px 15px 0px rgba(7, 7, 7, 0.82)'
        )
        setFontColor('white')
    }}
    onClick={props.onClick}
    >
        {props.name}
    </div>
  )
}

export default Calc_button