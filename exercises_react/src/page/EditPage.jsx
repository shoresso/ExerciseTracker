import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const EditPage = ({ exerciseToEdit }) => {
    const [name, setName] = useState(exerciseToEdit?.name || '');
    const [reps, setReps] = useState(exerciseToEdit?.reps || 0);
    const [weight, setWeight] = useState(exerciseToEdit?.weight || 0);
    const [unit, setUnit] = useState(exerciseToEdit?.unit || 'lbs');
    const [date, setDate] = useState(exerciseToEdit?.date || '');
    const navigate = useNavigate();
    
    const editExercise = async () => {
        const updatedExercise = {
                name: name, 
                reps: parseInt(reps),
                weight: parseInt(weight),
                unit: unit,
                date: date
            };
        const response = await fetch(`/exercises/${exerciseToEdit._id}`, {
            method: 'PUT',
            body: JSON.stringify(updatedExercise),
            headers: { 'Content-Type': 'application/json' },
        });
        if (response.status === 200) {
            alert('Successfully edited the exercise!');
        }
        else {
            const data = await response.json();
            alert(`Failed: ${data.Error}.  = ${response.status}`);
        }
        navigate('/');
    };
    
    return (
        <article>
            <h2>Edit Exercise</h2>

            <form onSubmit={e => { e.preventDefault(); editExercise(); }}>
                <fieldset>
                    <legend>Edit Details</legend>
                    <label>Name:
                        <input type="text" value= {name} onChange={e => setName(e.target.value)} />
                    </label>
                    <label>Reps:
                        <input type="number" value={reps} onChange={e => setReps(e.target.value)} />
                    </label>
                    <label>Weight:
                        <input type="number" value={weight} onChange={e => setWeight(e.target.value)} />
                    </label>
                    <label>Unit:
                        <select value={unit} onChange={e => setUnit(e.target.value)}>
                            <option value="lbs">lbs</option>
                            <option value="kgs">kgs</option>
                        </select>
                    </label>
                    <label>Date:       
                        <input type="text" value={date} onChange={e => setDate(e.target.value)} />
                    </label>    
                    <button type="submit">Save Changes</button>
                </fieldset>
            </form>
        </article>
    );
}

export default EditPage;