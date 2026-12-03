const Application = require("../models/application.model");

const getApplications = async function (req, res) {
  try {
    let application = await Application.find({ userId: req.user._id });

    return res.status(200).json({
      message: "All Applications fetched successfully",
      application,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const createApplication = async function (req, res) {
  try {
    let formData = req.body;

    let data = {
      ...formData,
      userId: req.user._id,
    };

    let application = await Application.create(data);

    return res.status(201).json({
      message: "Application created successfully",
      application,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getSingleApplication = async function (req, res) {
  try {
    const { id } = req.params;

    let application = await Application.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    return res.status(200).json({
      message: "Single Application fetched successfully",
      application,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteApplication = async function (req, res) {
  try {
    const { id } = req.params;

    let application = await Application.findOneAndDelete({
      _id: id,
      userId: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    return res.status(200).json({
      message: "Application deleted successfully",
      application,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateApplication = async function (req, res) {
  try {
    const { id } = req.params;
    let formData = req.body;

    delete formData.userId;

    let application = await Application.findOneAndUpdate(
      { _id: id, userId: req.user._id },
      formData,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    return res.status(200).json({
      message: "Application updated successfully",
      application,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  getApplications,
  createApplication,
  getSingleApplication,
  deleteApplication,
  updateApplication,
};
