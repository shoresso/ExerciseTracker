import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './page/HomePage';
import CreatePage from './page/CreatePage';
import EditPage from './page/EditPage';
import Exercises from './components/ExerciseList';

import './App.css'

function App() {
  const [exerciseToEdit, setExerciseToEdit] = useState(null);

  return (
    <div className="App">

      <Router>
        <header>
          <h1>Exercise Tracker</h1>
          <p>Full-stack MERN for workout tracking</p> 
          <img src="https://assets.clevelandclinic.org/transform/1ddd809a-8f70-42a8-8c13-e49915e44e60/lifting-weights-gym-2219863882" alt="Exercise" width="500rem" />
        </header>
        
        
       
        <Navigation />

        <main>
          <Routes>
            <Route path="/" element={<Home setExerciseToEdit = {setExerciseToEdit}/>} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/edit" element={<EditPage exerciseToEdit={exerciseToEdit} />} />
          </Routes>
        </main>

       
        <footer>

          <p>Copyright &copy; 2026 Sophie Shores</p>
        </footer>
      </Router>
    </div>
  );
}
        

export default App
