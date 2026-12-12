import { useState } from 'react'

/*
const statisticline = (props) =>
  <p>{props.text} {props.value}</p>;
*/

const Statistics = (props) => {

  const total = props.good + props.neutral + props.bad;
  const average = (total === 0) ? 'not available' : (props.good + props.bad * (-1)) / total;
  const positive = (total === 0) ? 'not available' : `${(props.good / total) * 100} %`;

  return (
    <>
    <table>
      <tbody>
      <StatisticLine text="good" value={props.good} />
      <StatisticLine text="neutral" value={props.neutral} />
      <StatisticLine text="bad" value={props.bad} />
      <StatisticLine text="all" value={total} />
      <StatisticLine text="average" value={average} />
      <StatisticLine text="positive" value={positive} />
      </tbody>
     </table>
    </>
  )
}

const StatisticLine = (props) => {
  return (
    <>
      <tr>
        <td>{props.text}</td>
        <td>{props.value}</td>
      </tr>
    </>
  )
}

const Button = (props) =>
    <button style={props.style} onClick={props.onClick}>{props.text}</button>;

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const handleGoodClick = () => setGood(good + 1);
  const handleNeutralClick = () => setNeutral(neutral + 1);
  const handleBadClick = () => setBad(bad + 1);

  const total = good + bad + neutral;

  return(
   <>
    <h1>Give feedback</h1>

    <Button style={{borderRadius:'4px'}} onClick={handleGoodClick} text="good" />
    <Button style={{borderRadius:'4px'}} onClick={handleNeutralClick} text="neutral" />
    <Button style={{borderRadius:'4px'}} onClick={handleBadClick} text="bad" />

    <h2>Statistics</h2>

    {(total === 0) ? <p>No feedback given</p> : <Statistics good={good} neutral={neutral} bad={bad} /> }
   </>
  )
}

export default App

