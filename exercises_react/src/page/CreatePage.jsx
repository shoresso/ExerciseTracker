import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';

export const CreatePage = () => {
    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('lbs');
    const [date, setDate] = useState('');
    const navigate = useNavigate();
    
    const addExercise = async () => {
        const newExercise = { 
            name,
            reps: parseInt(reps), 
            weight: parseInt(weight), 
            unit, 
            date 
        };
        const response = await fetch('/exercises', {
            method: 'POST',
            body: JSON.stringify(newExercise),
            headers: { 'Content-Type': 'application/json' },
        });
        if (response.status === 201) {
            alert('Successfully added the exercise!');
        } else {
            alert(`Failed to add exercise, status code = ${response.status}`);
        }
        navigate('/');
    };
    
    return (
        <article>
            <h2>Add Exercise</h2>
            < form onSubmit={e => { e.preventDefault(); addExercise(); }}>
                < fieldset>
                    <legend>Exercise Details</legend>
                        
                        <input
                                type="text"
                                placeholder="Exercise Name"
                                value={name}
                                onChange={e => setName(e.target.value)}
                            />
                       
                        <input
                                type="number"
                                placeholder="Reps"
                                value={reps}
                                onChange={e => setReps(e.target.value)}
                        />
                       
                        <input
                                type="number"
                                placeholder="Weight"
                                value={weight}
                                onChange={e => setWeight(e.target.value)}
                        />
                        
                        <select value={unit} onChange={e => setUnit(e.target.value)}>
                            <option value="lbs">lbs</option>
                            <option value="kgs">kgs</option>
                        </select>
                        <input
                            type="text"
                            value={date}
                            placeholder='mm-dd-yy'
                            onChange={e => setDate(e.target.value)}
                        />
                        
                        <button onClick={addExercise}>Add</button>
           
                 </fieldset>
            </form>        
        </article>
    );
};

export default CreatePage;