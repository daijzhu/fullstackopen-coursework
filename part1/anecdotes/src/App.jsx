import { useState } from 'react'

const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
];


const getRandomInt = (min, max) => {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}


/*******************************
 * randomly select one item from 'anecdotes' to be displayed when
 * the button 'next anecdote' is clicked; The 'vote' button adds one vote to
 * the item with a click; the one with the most vote is displayed
 */
const App = () => {

 const [selected, setSelected] = useState(0);
 const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0));

 let indexOfMax = 0; //index of the max number in 'votes' array
 votes.forEach( (vote, index) => {
    if (index === 0) return;

    if (vote > votes[indexOfMax])
      indexOfMax = index;
  })


 const handleNextAnecdoteClick = () => {
    const randomNum = getRandomInt(0, anecdotes.length);
    setSelected(randomNum);
 }

const handleVoteClick = () => {
    const newVotes = [...votes];
    newVotes[selected] += 1;
    setVotes(newVotes);
}

 return (
    <>
    <h1>Anecdote of the Day</h1>
    {anecdotes[selected]}
    <p>has {votes[selected]} votes</p>
    <button onClick={handleVoteClick}>vote</button>
    <button onClick={handleNextAnecdoteClick}>next anecdote</button>

    <h2>Anecdote with Most Vote</h2>
    <p>{anecdotes[indexOfMax]}</p>
    <p>has {votes[indexOfMax]} votes</p>
    </>
  )
}

export default App
