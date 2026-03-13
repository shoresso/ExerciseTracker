/**
 * Sophie Shores.
 */
import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercises_model.mjs';

const PORT = process.env.PORT;
const app = express();

function isDateValid(date) {
    const format = /^\d\d-\d\d-\d\d$/;
    return format.test(date);
}

const validateBody = (body) => {
    const {name, reps, weight, unit, date} = body;
    const keys = Object.keys(body);
    if(keys.length !== 5 || !name || !reps || !weight || !unit || !date){
        return false;
    }
        if (typeof name !== 'string' || name.length === 0){ return false; }
    if (!Number.isInteger(reps) || reps <= 0){ return false; }
    if (!Number.isInteger(weight) || weight <= 0){ return false; }
    if (unit !== 'lbs' && unit !== 'kgs'){ return false; }
    if (!isDateValid(date)){ return false; }
    return true;
};
    
app.use(express.json());

app.post('/exercises', asyncHandler(async (req, res) => {
    if (validateBody(req.body)) {
        const result = await exercises.createExercise(
            req.body.name,req.body.reps, req.body.weight, req.body.unit, req.body.date);
        res.status(201).json(result);
    } else {
        res.status(400).json({Error: "Invalid request"});
    }
}));

app.get('/exercises', asyncHandler(async (req, res) => {
    const result = await exercises.findExercises();
    res.status(200).json(result);
}));
app.get('/exercises/:id', asyncHandler(async (req, res) => {
    const exercise = await exercises.findExerciseById(req.params.id);
    if (exercise) {
        res.status(200).json(exercise);
    } else {
        res.status(404).json({Error: "Not found"});
    }
}));

app.put('/exercises/:_id', asyncHandler(async (req, res) => {
    if (!validateBody(req.body)) {
        res.status(400).json({Error: "Invalid request"});
        return;
    }
    const updateCount = await exercises.replaceExercise(
       req.params._id, req.body.name, req.body.reps, req.body.weight, req.body.unit, req.body.date
    );
    if (updateCount === 1) {
        res.status(200).json({
            _id: req.params._id,
            name: req.body.name,
            reps: req.body.reps,
            weight: req.body.weight,
            unit: req.body.unit,
            date: req.body.date,

            });
    } else {
        res.status(404).json({Error: "Not found"});
    }   
}));

app.delete('/exercises/:_id', asyncHandler(async (req, res) => {
    const deleteCount = await exercises.deleteByID(req.params._id);
    if (deleteCount === 1) {
        res.status(204).send();
    } else {
        res.status(404).json({Error: "Not found"});
    }
}));
app.listen(PORT, async () => {
    await exercises.connect()
    console.log(`Server listening on port ${PORT}...`);
});


