const member = require('../models/Member.model');
const mongoose = require('mongoose');

exports.memberController = {
    addMember: async (req, res) => {
        try {
            const { 
    name,
    middleName,
    surname,
    mobile,
    church,
    gavparivar,
    familyHead,
    familyHeadId,
    relationWithFamilyHead,
    birthDate,
    education,
    baptism,
    confirmation,
    marriage,
    marriedInChurch
  }= req.body;
            const newMember = new member(
                {
            name: name,
            middleName: middleName,
            surname: surname,
            mobile: mobile,
            church: church,
            gavparivar: gavparivar,
            familyHead: familyHead,
            familyHeadId: familyHeadId?familyHeadId:null,
            relationWithFamilyHead: relationWithFamilyHead,
            birthDate: birthDate,
            education: education,
            baptism: baptism,
            confirmation: confirmation,
            marriage: marriage,
            marriedInChurch: marriedInChurch
});
            await newMember.save();
            if (newMember) {
                res.status(201).json({ message: "Member created successfully", member: newMember, status: 201 });
            }
            else {
                res.status(400).json({ message: "Failed to create member", status: 400 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error creating member", error: error.message, status: 500 });
            console.error("Error creating member:", error);
        }
    },
    getAllMembers: async (req, res) => {
        try {
            const members = await member.find().populate('church').populate('gavparivar');
            if (members.length > 0) {
                
                res.status(200).json({ message: "Members fetched successfully", data: members, status: 200 });
            }
            else {
                res.status(404).json({ message: "No members found", status: 404 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error fetching members", error: error.message, status: 500 });
        }
    },
    updateMember: async (req, res) => {
        try {
            const { id } = req.params;
            const { name, age, phone, church, gavparivar, familyHead } = req.body;
            const updatedMember = await

                member.findByIdAndUpdate(id, { name, age, phone, church, gavparivar, familyHead }, { new: true });
            if (updatedMember) {
                res.status(200).json({ message: "Member updated successfully", member: updatedMember, status: 200 });
            }
            else {
                res.status(404).json({ message: "Member not found", status: 404 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error updating member", error: error.message, status: 500 });
        }
    },
    deleteMember: async (req, res) => {
        try {
            const { id } = req.params;
            const deletedMember = await member.findByIdAndDelete(id);
            if (deletedMember) {
                res.status(200).json({ message: "Member deleted successfully", member: deletedMember, status: 200 });
            }
            else {
                res.status(404).json({ message: "Member not found", status: 404 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error deleting member", error: error.message, status: 500 });
        }
    }
};