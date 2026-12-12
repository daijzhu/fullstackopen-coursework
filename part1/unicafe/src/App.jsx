import { useState } from 'react'

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [total, setTotal] = useState(0);
  const [average, setAverage] = useState(0);
  const [positive, setPositive] = useState(0);

  const handleGood = () => {
    let updateGood = good + 1;
    setGood(updateGood);
    let updateTotal = updateGood + neutral + bad;
    setTotal(updateTotal);
    let updateAverage = ( updateGood * 1 + bad * (-1) ) / updateTotal;
    console.log(`in handle Good, total - ${updateTotal}`);
    console.log(`average - ${updateAverage}`);
    setAverage(updateAverage);

    let updatePositive = ( updateGood / updateTotal ) * 100;
    console.log(`updatePositive `, updatePositive)
    setPositive(updatePositive);
  }

  const handleNeutral = () => {
    let updateNeutral = neutral + 1;
    setNeutral(updateNeutral);
    let updateTotal = good + updateNeutral+ bad;
    setTotal(updateTotal);
    console.log(`in handle Neutral, total - ${updateTotal}`);
    let updateAverage = ( good * 1 + bad * (-1) ) / updateTotal;
    console.log(`in handle neutral, total - ${updateTotal}`);
    console.log(`average - ${updateAverage}`);
    setAverage(updateAverage);

    let updatePositive = ( good / updateTotal ) * 100;
    console.log(`updatePositive `, updatePositive)
    setPositive(updatePositive);
  }

  const handleBad = () => {
    let updateBad = bad + 1;
    setBad(updateBad);
    let updateTotal = good + neutral + updateBad;
    setTotal(updateTotal);
    console.log(`in handle bad, total - ${updateTotal}`);

    let updateAverage = ( good * 1 + updateBad * (-1) ) / updateTotal;
    console.log(`in handle bad, total - ${updateTotal}`);
    console.log(`in handle bad, average - ${updateAverage}`);
    setAverage(updateAverage);

    let updatePositive = ( good / updateTotal ) * 100;
    console.log(`updatePositive `, updatePositive)
    setPositive(updatePositive);
  }

  return(
   <>
    <h1>Give feedback</h1>

    <button style={{borderRadius:'4px'}} onClick={handleGood}>good</button>
    <button style={{borderRadius:'4px'}} onClick={handleNeutral}>neutral</button>
    <button style={{borderRadius:'4px'}} onClick={handleBad}>bad</button>

    <h2>statistics</h2>

    <p style={{margin: 0, lineHeight: 1.3}}>good {good} </p>
    <p style={{margin: 0, lineHeight: 1.3}}>neutral {neutral} </p>
    <p style={{margin: 0, lineHeight: 1.3}}>bad {bad} </p>
    <p style={{margin: 0, lineHeight: 1.3}}>all {total}</p>
    <p style={{margin: 0, lineHeight: 1.3}}>average {average}</p>
    <p style={{margin: 0, lineHeight: 1.3}}>positive {positive} %</p>

   </>
  )
}

export default App

