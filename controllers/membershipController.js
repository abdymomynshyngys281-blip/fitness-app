const MembershipPlan = require("../models/MembershipPlan");

exports.getPlans = async (req, res, next) => {
  try {
    const plans = await MembershipPlan.find();
    res.json(plans);
  } catch (err) {
    next(err);
  }
};

exports.createPlan = async (req, res, next) => {
  try {
    const { name, durationInDays, price, description } = req.body;

    const plan = await MembershipPlan.create({
      name,
      durationInDays,
      price,
      description
    });

    res.status(201).json(plan);
  } catch (err) {
    next(err);
  }
};
