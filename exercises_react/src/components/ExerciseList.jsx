import React from 'react';
import ExerciseRow from './ExerciseRow';

function ExerciseList({ exercises, onDelete, onEdit }) {
    return (
        <table id = "exercises">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Reps</th>
                    <th>Weight</th>
                    <th>Date</th>
                    <th>Unit</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {exercises.map((exercise, i) => (
                    <ExerciseRow
                        key={i}
                        exercise={exercise}
                        onDelete={onDelete}
                        onEdit={onEdit}
                    />
                ))}
            </tbody>
        </table>
    );
}

export default ExerciseList;