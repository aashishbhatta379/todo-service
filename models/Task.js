import mongoose from 'mongoose';
const schema = new mongoose.Schema({
    title: {type: String, required: true, trim: true, maxlength: 100},
    description: {type: String, trim: true},
    isCompleted: {type: Boolean, default: false},
    dueDate: Date
}, {timestamps: true, versionKey: false});
export default mongoose.model('Task', schema);
