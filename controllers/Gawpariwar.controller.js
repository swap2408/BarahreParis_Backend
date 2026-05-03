const mongoose = require("mongoose");
const gawparivar = require("../models/gawparivar.model.js");

exports.gawparivarController = {
    addGawparivar: async (req, res) => {
        try {
            const { name, church } = req.body;
            console.log("Received data for new Gawparivar:", { name, church });
           
            let obj ={
                name,
                churchid: church
            }
            console.log("Received data for new Gawparivar:", obj);
            // return false
            const newGawparivar = new gawparivar(obj);
            await newGawparivar.save();
            if (newGawparivar) {
                res.status(201).json({ message: "Gawparivar created successfully", gawparivar: newGawparivar, status: 201 });
            }
            else {
                res.status(400).json({ message: "Failed to create Gawparivar", status: 400 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error creating Gawparivar", error: error.message, status: 500 });
            console.error("Error creating Gawparivar:", error);
        }
    },
    getAllGawparivar: async (req, res) => {
        try {
            const gawparivars = await gawparivar.aggregate([
                {$match:{}},
                {$lookup:{
                    from:'churches',
                    localField:'churchid',
                    foreignField:'_id',
                    as:'churchDetails'
                }},
                {$unwind:'$churchDetails'},
                {$project:{
                    _id: 1,
                    name: 1,
                    churchDetails: 1
                }}
                ]);
            if (gawparivars.length > 0) {
                // console.log("Gawparivars fetched successfully:", gawparivars);
                res.status(200).json({ message: "Gawparivars fetched successfully", data: gawparivars, status: 200 });
            }
            else {
                res.status(404).json({ message: "No Gawparivars found", status: 404 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error fetching Gawparivars", error: error.message, status: 500 });
        }
    },
    updateGawparivar: async (req, res) => {
        try {
            const { id } = req.params;
            const { name, churchid } = req.body;
            const updatedGawparivar = await gawparivar.find
                .findByIdAndUpdate(id, { name, churchid }, { new: true });
            if (updatedGawparivar) {
                console.log("Gawparivar updated successfully:", updatedGawparivar);
                res.status(200).json({ message: "Gawparivar updated successfully", gawparivar: updatedGawparivar, status: 200 });
            }
            else {
                res.status(404).json({ message: "Gawparivar not found", status: 404 });
            }   
        }
        catch (error) {
            res.status(500).json({ message: "Error updating Gawparivar", error: error.message, status: 500 });
            console.error("Error updating Gawparivar:", error);
        }
    },
    deleteGawparivar: async (req, res) => {
        try {
            const { id } = req.params;
            const deletedGawparivar = await gawparivar.findByIdAndDelete(id);
            if (deletedGawparivar) {
                console.log("Gawparivar deleted successfully:", deletedGawparivar);
                res.status(200).json({ message: "Gawparivar deleted successfully", gawparivar: deletedGawparivar, status: 200 });
            }
            else {
                res.status(404).json({ message: "Gawparivar not found", status: 404 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error deleting Gawparivar", error: error.message, status: 500 });
            console.error("Error deleting Gawparivar:", error);
        }
    },
    
}