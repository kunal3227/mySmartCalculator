import React from 'react'
import Calc_button from './calc_button'
import '../logic/calculation'
import { logic } from '../logic/calculation'

function Keypad(props) {
  // const calc = [1,2,3,4,5,6,7,8,9,0,'+','-','/','X','=','C','<<']
  const calc = [
    ["C","<<","/","X"],
    ["7","8","9","-"],
    ["4","5","6","+"],
    ["1","2","3","="],
    ["0"]
  ]

   const handleButtonClick = (btnValue) =>{
    console.log();
    if (props.output == '0'){
      console.log("potato");
      props.setOutput(btnValue)
    }else{
      props.setOutput((prev)=>(prev + btnValue))
    }
    logic(props.output, btnValue, props.setOutput)
    console.log(btnValue);
   }


  return (
    // <div>
    //   {
    //     calc.map((item, idx) => (
    //       <Calc_button key={idx} name={item} />
    //     ))
    //   }
    // </div>

    <div style={{display: 'grid', gap:'10px',gridTemplateColumns: 'repeat(4 ,70px)',maxWidth: '400px'}}>
      {
        calc.flat().map((btn, idx) => {
          return (<Calc_button name={btn} key={idx} onClick = {() => handleButtonClick(btn)} />)//
        })
      }
    </div>
  )
}

export default Keypad