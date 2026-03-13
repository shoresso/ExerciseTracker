import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ExerciseList from '../components/ExerciseList';


function HomePage({ setExerciseToEdit }) {
    const [exercises, setExercises] = useState([]);
    const navigate = useNavigate();

    const loadExercises = async () => {
        const response = await fetch('/exercises');
        const data = await response.json();
        setExercises(data);
    };

    const onDelete = async (_id) => {
        const response = await fetch(`/exercises/${_id}`, { method: 'DELETE' });
       if (response.status === 204) {
            loadExercises();
         } else {
            console.error(`Failed to delete exercise with id ${_id}`);
        }
    };
    
    const onEdit = (exercise) => {
        setExerciseToEdit(exercise);
        navigate("/edit");
    };

    useEffect(() => {
        loadExercises();
    }, []);
    
    return (
        <>
            <h2>List of Exercises</h2>
            <ExerciseList
                exercises={exercises}
                onDelete={onDelete}
                onEdit={onEdit}
            />
            
            <br/>
            
        </>
    );
}

export default HomePage;
                       