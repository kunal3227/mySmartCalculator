import React from 'react'

function Result_display(props) {
  return (
    <div 
    style={{
        width: '300px',
        height:'60px',
        backgroundColor: 'gray',
        borderRadius: '10px',
        marginBottom: '10px',
        color: 'white',
        textAlign: 'right',
        paddingRight: '20px',
        fontSize: '45px'
    }}
    >
        {props.output}
    </div>
  )
}

export default Result_display