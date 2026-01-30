const Customer = require('../models/Customer');

// 1. Get all customers
exports.getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.find();
        res.json(customers);
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};

// 2. Get a single customer by ID
exports.getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) return res.status(404).json({ message: "Customer not found" });
        res.json(customer);
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};

// 3. Create a new customer
exports.createCustomer = async (req, res) => {
    try {
        const { name, contact_info, status } = req.body;
        const newCustomer = new Customer({ name, contact_info, status });
        await newCustomer.save();
        res.status(201).json(newCustomer);
    } catch (err) {
        res.status(400).json({ message: "Validation Error", error: err.message });
    }
};

// 4. Update customer details
exports.updateCustomer = async (req, res) => {
    try {
        const updatedCustomer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedCustomer) return res.status(404).json({ message: "Customer not found" });
        res.json(updatedCustomer);
    } catch (err) {
        res.status(400).json({ message: "Update failed", error: err.message });
    }
};

// 5. Delete a customer
exports.deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);
        if (!customer) return res.status(404).json({ message: "Customer not found" });
        res.json({ message: "Customer deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};