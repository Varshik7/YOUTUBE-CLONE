import History from "../models/history.model.js";

export const addHistory = async (req, res) => {
    const history = await History.create({
        user: req.user.id,
        video: req.body.videoId
    });
    res.json(history);
};

export const getHistory = async (req, res) => {
    try {
        const history = await History
            .find({ user: req.user.id })
            .populate("video");

        res.json(history);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};