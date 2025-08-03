 import React from 'react'

import Keypad from './components/Keypad'
import Result_display from './components/Result_display'

function App() {
  const [output, setOutput] = React.useState('0')
  return (
    <div>
      <Result_display output={output}/>
      <Keypad setOutput = {setOutput} output={output} />
    </div>
  )
}

export default App
