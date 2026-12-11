import Header from "./Header"
import Content from "./Content"
import Total from "./Total"

const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <div>

      <Header course={course}/>
      
      <Content name={part1} exercices={exercises1}/>
      
      <Content name={part2} exercices={exercises2}/>
      
      <Content name={part3} exercices={exercises3}/>
      
      <Total exercises1={exercises1} exercises2={exercises2} exercises3={exercises3}/>

    </div>
  )
}

export default App