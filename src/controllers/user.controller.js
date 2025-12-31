// Import mongoose và model User
const mongoose = require('mongoose');
const userModel = require("../models/user.model");

// Tạo mới một User
const createUser = (req, res) => {
    const { fullName, phone, status } = req.body;

    if (!fullName || !phone) {
        return res.status(400).json({
            message: "Full name và phone là bắt buộc"
        });
    }

    const newUser = new userModel({
        _id: new mongoose.Types.ObjectId(),
        fullName,
        phone,
        status: status || "Level 0"
    });

    userModel.create(newUser)
        .then(result => {
            res.status(201).json({
                message: "Tạo user thành công",
                user: result
            });
        })
        .catch(err => {
            res.status(500).json({
                message: `Có lỗi xảy ra: ${err.message}`
            });
        });
};

// Lấy tất cả User
const getAllUser = async (req, res) => {
    try {
        const users = await userModel.find();
        res.status(200).json({
            message: "Lấy danh sách user thành công",
            users
        });
    } catch (error) {
        res.status(500).json({
            message: `Có lỗi xảy ra: ${error.message}`
        });
    }
};

// Lấy User theo ID
const getUserById = async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({
            message: "ID user không hợp lệ"
        });
    }

    try {
        const user = await userModel.findById(id).lean();
        if (!user) {
            return res.status(404).json({
                message: "User không tồn tại"
            });
        }
        res.status(200).json({
            message: "Lấy thông tin user thành công",
            user
        });
    } catch (error) {
        res.status(500).json({
            message: `Có lỗi xảy ra: ${error.message}`
        });
    }
};

// Cập nhật User theo ID
const updateUserById = async (req, res) => {
    const { id } = req.params;
    const { fullName, phone, status } = req.body;

    if (!id) {
        return res.status(400).json({
            message: "ID user không hợp lệ"
        });
    }

    if (!fullName || !phone) {
        return res.status(400).json({
            message: "Full name và phone bắt buộc nhập"
        });
    }

    try {
        const updatedUser = await userModel.findByIdAndUpdate(
            id,
            { fullName, phone, status },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User không tồn tại"
            });
        }

        res.status(200).json({
            message: "Cập nhật user thành công",
            user: updatedUser
        });
    } catch (error) {
        res.status(500).json({
            message: `Có lỗi xảy ra: ${error.message}`
        });
    }
};

// Xóa User theo ID
const deleteUserById = async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({
            message: "ID user không hợp lệ"
        });
    }

    try {
        const deletedUser = await userModel.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User không tồn tại"
            });
        }

        res.status(200).json({
            message: "Xóa user thành công",
            user: deletedUser
        });
    } catch (error) {
        res.status(500).json({
            message: `Có lỗi xảy ra: ${error.message}`
        });
    }
};
const getUser = async (req, res) => {
    const { fullName, phone } = req.query; 

    try {
        const user = await User.findOne({ fullName, phone });
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error retrieving user", error });
    }
};

// Xuất các hàm CRUD
module.exports = {
    createUser,
    getAllUser,
    getUserById,
    updateUserById,
    deleteUserById,
    getUser
};
