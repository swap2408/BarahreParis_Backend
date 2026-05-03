
const gawparivarModel = require("../models/gawparivar.model");
const memberModel = require("../models/Member.model");
const mongoose = require('mongoose');
exports.masterController = {
    filterGawparivarbyChurch: async (req, res) => {
        try {
            let churchId = req.query.church;
            if (!churchId) {
                return res.status(400).json({ message: "Church ID is required", data: [], status: 400 });
            }

            const members = await gawparivarModel.aggregate([
                { $match: {churchid: new mongoose.Types.ObjectId(churchId)} }
            ]);
            if (members.length > 0) {
                res.status(200).json({ message: "gawparivar fetched successfully", data: members, status: 200 });
            }
            else {
                res.status(404).json({ message: "No gawparivar found", data: [], status: 404 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error fetching gawparivar", error: error.message, status: 500 });
        }
    },
    filterMembersByGawparivar: async (req, res) => {
        try {
            let gawparivarId = req.query.gavparivar;
            console.log("Received Gawparivar ID:", gawparivarId); // Debug log
            if (!gawparivarId) {
                return res.status(400).json({ message: "Gawparivar ID is required", data: [], status: 400 });
            }
            const members = await memberModel.aggregate([
                { $match: { gavparivar: new mongoose.Types.ObjectId(gawparivarId), familyHead: true } }
            ]);
            if (members.length > 0) {
                res.status(200).json({ message: "Members fetched successfully", data: members, status: 200 });
            }
            else {
                res.status(404).json({ message: "No members found", data: [], status: 404 });
            }
        }
        catch (error) {
            res.status(500).json({ message: "Error fetching members", error: error.message, status: 500 });
        }
    },
    getStatsData :async (req, res) => {
        try {
    const stats = await memberModel.aggregate([
      {
        $facet: {
          totalMembers: [{ $count: "count" }],

          male: [
            { $match: { gender: "Male" } },
            { $count: "count" }
          ],

          female: [
            { $match: { gender: "Female" } },
            { $count: "count" }
          ],

          children: [
            {
              $match: {
                birthDate: {
                  $gte: new Date(new Date().setFullYear(new Date().getFullYear() - 18))
                }
              }
            },
            { $count: "count" }
          ],

          aged: [
            {
              $match: {
                birthDate: {
                  $lte: new Date(new Date().setFullYear(new Date().getFullYear() - 60))
                }
              }
            },
            { $count: "count" }
          ]
        }
      }
    ]);

    // Clean response
    const result = {
      total: stats[0].totalMembers[0]?.count || 0,
      male: stats[0].male[0]?.count || 0,
      female: stats[0].female[0]?.count || 0,
      children: stats[0].children[0]?.count || 0,
      aged: stats[0].aged[0]?.count || 0,
    };

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }

    }
};