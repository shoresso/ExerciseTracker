/**
 * Sophie Shores.
 */
import mongoose from 'mongoose';
import 'dotenv/config';

const EXERCISE_DB_NAME = 'exercise_db';

let connection = undefined;

/**
 * This function connects to the MongoDB server and to the database
 *  'exercise_db' in that server.
 */
async function connect(){
    try{
        connection = await mongoose.connect(process.env.MONGODB_CONNECT_STRING, 
                {dbName: EXERCISE_DB_NAME});
        console.log("Successfully connected to MongoDB using Mongoose!");
    } catch(err){
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`)
    }
}

const exerciseSchema = new mongoose.Schema({
    name: {type: String, required: true},
    reps: {type: Number, required: true},
    weight: {type: Number, required: true},
    unit: {type: String, required: true},
    date: {type: String, required: true}
});
const Exercise = mongoose.model('Exercise', exerciseSchema);
const createExercise = async (name, reps, weight, unit, date) => {
    const exercise = new Exercise({name, reps, weight, unit, date});
    return exercise.save();
}
const findExercises = async () => {
    const query = Exercise.find();
    return query.exec();
}
const findExerciseById = async (_id) => {
    return await Exercise.findById(_id);
}
const replaceExercise = async (_id, name, reps, weight, unit, date) => {
    const result = await Exercise.replaceOne({_id: _id}, {name, reps, weight, unit, date});
    return result.matchedCount;
}
const deleteByID = async (_id) => {
    const result = await Exercise.deleteOne({_id: _id});
    return result.deletedCount;
}
export { connect, createExercise, findExercises, findExerciseById, replaceExercise, deleteByID };