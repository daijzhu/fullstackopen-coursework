const App = () => {

  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: "Fundamentals of React",
        exercies: 10,
      },
      { name: "Using props to pass data", exercies: 7, },
      {
        name: "State of component",
        exercies: 14,
      },
    ]
  }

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
    console.log(`in part, props ${props}`);
    return (
      <>
        <p>
          {props.part.name} {props.part.exercies}
        </p>
      </>
    )
  }

  const Content = (props) => {
    console.log("content, props - ", props);
    return (
      <div>
        { props.parts.map( (part, index) =>
          <Part key={index} part={part} />
        ) }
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
      <Header course={course['name']} />
      <Content
       parts={course.parts}
      />
      <Total
        exercises={[part1.exercies, part2.exercies, part3.exercies]}
      />
    </div>
  );
}

export default App;
