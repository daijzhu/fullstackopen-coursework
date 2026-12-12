import { useState } from 'react'

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  return(
   <>
    <h1>Give feeback</h1>

    <button style={{borderRadius:'4px'}} onClick={() => setGood(good + 1)}>good</button>
    <button style={{borderRadius:'4px'}} onClick={() => setNeutral(neutral + 1)}>neutral</button>
    <button style={{borderRadius:'4px'}} onClick={() => setBad(bad+ 1)}>bad</button>

    <h2>statistics</h2>

    <ul style={{listStyle: "none"}}>
      <li>good {good} </li>
      <li>neutral {neutral} </li>
      <li>bad {bad}</li>
    </ul>

   </>
  )
}

export default App

