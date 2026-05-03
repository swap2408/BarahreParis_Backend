const mongoose = require("mongoose");
const Church = require("../models/Church.model.js");

// Create a new church
exports.createChurch = {
    addChurch: async (req, res) => {
        try {
            const { name, location } = req.body;
        
            const newChurch = new Church({ name, location });
            await newChurch.save();
            if (newChurch) {
                console.log("Church created successfully:", newChurch);
                res.status(201).json({ message: "Church created successfully", church: newChurch,status:201 });
            }
                else {
                    res.status(400).json({ message: "Failed to create church", status:400 });
                }
        }
        catch (error) {
            res.status(500).json({ message: "Error creating church", error: error.message, status:500 });
            console.error("Error creating church:", error);
        }
     },
        // Get all churches
    getAllChurches: async (req, res) => {
        try {
            const churches = await Church.find();
            if (churches.length > 0) {
                // console.log("Churches fetched successfully:", churches);
                res.status(200).json({ message: "Churches fetched successfully", data:churches, status:200 });
            }
            else {
                res.status(404).json({ message: "No churches found", status:404 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error fetching churches", error: error.message, status:500 });
        }
        },

}