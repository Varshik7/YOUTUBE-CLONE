import Subscription from "../models/subscription.model.js";

export const toggleSubscription = async (req, res) => {
    const { channelId } = req.params;

    const existing = await Subscription.findOne({
        subscriber: req.user.id,
        channel: channelId
    });

    if (existing) {
        await existing.deleteOne();
        return res.json({ subscribed: false });
    }

    await Subscription.create({
        subscriber: req.user.id,
        channel: channelId
    });

    res.json({ subscribed: true });
};