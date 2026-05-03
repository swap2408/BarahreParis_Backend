const mongoose = require('mongoose');
const churchSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    churchid: {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'Church',
        required: true,
    },
   
},{
    timestamps: true
});
module.exports = mongoose.model('Gawparivar', churchSchema);
