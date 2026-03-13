import React from 'react';
import { MdEdit, MdDeleteForever } from 'react-icons/md';

function ExerciseRow({ exercise, onDelete, onEdit }) {
    return (
        <tr>
            <td>{exercise.name}</td>
            <td>{exercise.reps}</td>
            <td>{exercise.weight}</td>
            <td>{exercise.date}</td>
            <td>{exercise.unit}</td>
            <td><MdEdit onClick={() => onEdit(exercise)} style={{ cursor: 'pointer' }} /></td>
            <td><MdDeleteForever onClick={() => onDelete(exercise._id)} style={{ cursor: 'pointer' }} /></td>
        </tr>
    );
}

export default ExerciseRow;
