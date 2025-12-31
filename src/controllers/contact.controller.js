const mongoose = require('mongoose');
const ContactModel = require("../models/contact.model");

// Tạo một contact mới
const createContact = async (req, res) => {
    const { email } = req.body;

    // Kiểm tra tính hợp lệ của email
    if (!email) {
        return res.status(400).json({
            message: "Email không hợp lệ"
        });
    }

    try {
        const newContact = new ContactModel({ email });
        const result = await newContact.save();
        
        return res.status(201).json({
            message: "Tạo contact thành công",
            contact: result
        });
    } catch (error) {
        return res.status(500).json({
            message: `Có lỗi xảy ra: ${error.message}`
        });
    }
};

// Lấy tất cả contacts
const getAllContacts = async (req, res) => {
    try {
        const contacts = await ContactModel.find();
        return res.status(200).json({
            message: "Lấy danh sách contacts thành công",
            contacts
        });
    } catch (error) {
        return res.status(500).json({
            message: `Có lỗi xảy ra: ${error.message}`
        });
    }
};

// Lấy contact theo ID
const getContactById = async (req, res) => {
    const { id } = req.params;

    // Kiểm tra tính hợp lệ của ID
    if (!id) {
        return res.status(400).json({
            message: "ID contact không hợp lệ"
        });
    }

    try {
        const contact = await ContactModel.findById(id);
        if (!contact) {
            return res.status(404).json({
                message: "Contact không tồn tại"
            });
        }

        return res.status(200).json({
            message: "Lấy thông tin contact thành công",
            contact
        });
    } catch (error) {
        return res.status(500).json({
            message: `Có lỗi xảy ra: ${error.message}`
        });
    }
};

// Cập nhật contact theo ID
const updateContactById = async (req, res) => {
    const { id } = req.params;
    const { email } = req.body;

    // Kiểm tra tính hợp lệ của ID và email
    if (!id) {
        return res.status(400).json({
            message: "ID contact không hợp lệ"
        });
    }
    if (!email) {
        return res.status(400).json({
            message: "Email không hợp lệ"
        });
    }

    try {
        const updatedContact = await ContactModel.findByIdAndUpdate(
            id,
            { email },
            { new: true } // Trả về đối tượng đã được cập nhật
        );

        if (!updatedContact) {
            return res.status(404).json({
                message: "Contact không tồn tại"
            });
        }

        return res.status(200).json({
            message: "Cập nhật contact thành công",
            contact: updatedContact
        });
    } catch (error) {
        return res.status(500).json({
            message: `Có lỗi xảy ra: ${error.message}`
        });
    }
};

// Xóa contact theo ID
const deleteContactById = async (req, res) => {
    const { id } = req.params;

    // Kiểm tra tính hợp lệ của ID
    if (!id) {
        return res.status(400).json({
            message: "ID contact không hợp lệ"
        });
    }

    try {
        const deletedContact = await ContactModel.findByIdAndDelete(id);

        if (!deletedContact) {
            return res.status(404).json({
                message: "Contact không tồn tại"
            });
        }

        return res.status(200).json({
            message: "Xóa contact thành công",
            contact: deletedContact
        });
    } catch (error) {
        return res.status(500).json({
            message: `Có lỗi xảy ra: ${error.message}`
        });
    }
};

module.exports = {
    createContact,
    getAllContacts,
    getContactById,
    updateContactById,
    deleteContactById
};
