const App = () => {
  const course = 'Half Stack application development';

  const part1 = {
    name: "Fundamentals of React",
    exercies: 10,
  }

  const part2 = {
    name: "Using props to pass data",
    exercies: 7,
  }

  const part3 = {
    name: "State of component",
    exercies: 14,
  }

  const Header = (props) => {
    return <h1>{props.course}</h1>;
  }

  const Part = (props) =>{

    console.log(props);

    return (
      <>
        <p>
          {props.part.name} {props.part.exercies}
        </p>
      </>
    )
  }

  const Content = (props) => {
    return (
      <div>
        <Part part={props.part1} />
        <Part part={props.part2} />
        <Part part={props.part3} />
      </div>
    );
  }

  const Total = (props) => {
    return (
      <>
      <p>Number of exercises: {props.exercises[0]+props.exercises[1]+props.exercises[2]}</p>
      </>
    )
  }

  return (
    <div>
      <Header course={course} />
      <Content
       part1={part1}
       part2={part2}
       part3={part3}
      />
      <Total
        exercises={[part1.exercies, part2.exercies, part3.exercies]}
      />
    </div>
  );
}

export default App
