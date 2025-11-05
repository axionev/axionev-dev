import './App.css'
// import Hello from './components/cas1/Hello'
// import Car from './components/cas1/Car'
// import Movie from './components/cas1/Movie'
// import Practice from './components/cas1/Practice1'
// import NewComponent from './components/cas1/New17'
// import Welcome from './components/cas2/Welcome'
// import Zdravo from './components/cas2/Zdravo'
// import Comments from './components/cas2/Comments'
// import Student from './components/cas2/Student'
// import FruitList from './components/cas2/FruitsList'
// import Book from './components/cas3/Book'
// import TeamRoster from './components/cas3/TeamRoster'
// import Counter from './components/cas4/Counter'
// import NameInput from './components/cas4/NameInput'
// import ToggleText from './components/cas4/ToggleText'
// import UserProfile from './components/cas4/UserProfile'
// import ColorChanger from './components/cas4/ColorChanger'
// import Card from './components/cas5/Card'
// import OldCard from './components/cas6/OldCard'
// import NewCard from './components/cas6/NewCard'
import Welcome from './components/cas6/Welcome'
import Timer from './components/cas6/Timer'
import UsersList from './components/cas6/UsersList'
import Posts from './components/cas6/Posts'
import Button from './components/cas7/Button'
import Login from './components/cas7/Login'

const App = () => {
  const ime = "Nick"
  const godini = 29
  const student = {
    name1: "Tome",
    lastName: "Trencev",
    college: "Ukim"
  }

  const fruits = ["apple", "bananna", "cherry", "pear" ]

    const book = {

    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925,
    available:true,
    genres: ["Classic", "Fiction", "Literature"]

  }

  const players = [
      {name:"Messi", position: "Forward", stats: { goals: 20 ,assists: 10, isCaptain:true}},
      {name:"Neymar.Jr", position: "Forward", stats: { goals: 20 ,assists: 10, isCaptain:true}},
      {name:"Ronaldinho", position: "Forward", stats: { goals: 20 ,assists: 10, isCaptain:true}},
    ]

    const players2 = [
      {name:"Kaka", position: "Forward", stats: { goals: 20 ,assists: 10, isCaptain:true}},
      {name:"Runi", position: "Forward", stats: { goals: 20 ,assists: 10, isCaptain:true}},
      {name:"Zlatan", position: "Forward", stats: { goals: 20 ,assists: 10, isCaptain:true}},
    ]  


const text = "Working on a app!"


  return (
    <>
      {/* <Hello/>
      <Practice />
      <Car />
      <Movie />
      <NewComponent /> */}
      {/* <Welcome name="Nick" lastName="Nevchev" age={29}/>
      <Welcome name="Tome" lastName="Trenchev" age={32}/>
      <Welcome name="Riste" lastName="Ristevski" age={32}/>
      <Zdravo name="Nikola" lastName="Nevchev" age={29}/>
      <Comments hasComment={true} multipleComments={true} />
      <Student student={student} />
      // <FruitList listofFruits={fruits} /> */}
      {/* // <Book book={book} />
      // <TeamRoster listOfPlayers={players} />
      // <TeamRoster listOfPlayers={players2} /> */}
      {/* <Counter />
      <NameInput/>
      <ToggleText/>
      <UserProfile/>
      <ColorChanger /> */}
      {/* <Card text={text} /> */}
      {/* <OldCard />
      <NewCard /> */}
      {/* <Welcome />
      <Timer /> */}
      {/* <UsersList /> */}
      {/* <Posts /> */}
      {/* <Button onClick={() => alert("YOU CLICKED")} variant='primary'>
        ClickHere
      </Button>
      <Button onClick={() => alert("YOU CLICKED")} variant='outlined'>
        Outlined
      </Button>
      <Button onClick={() => alert("YOU CLICKED")} variant='secondary'>
        Secondary
      </Button>
      <Button onClick={() => alert("YOU CLICKED")} variant='warning'>
      //   Warning
      // </Button> */}
      <Login/>
      
    </>
  )
}

export default App
