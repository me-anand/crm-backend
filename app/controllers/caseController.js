import Case, { findByIdAndUpdate, find } from '../models/Case';

// Create a new support case (POST /api/cases)
export async function createCase(req, res) {
    try {
        const { customer_id, assigned_to, priority, status } = req.body;
        
        const newCase = new Case({
            customer_id,
            assigned_to,
            priority,
            status
        });

        const savedCase = await newCase.save();
        res.status(201).json(savedCase);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// Update a case status or priority (PATCH /api/cases/:id)
export async function updateCase(req, res) {
    try {
        const updatedCase = await findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // returns the updated document
        );
        
        if (!updatedCase) return res.status(404).json({ message: "Case not found" });
        res.json(updatedCase);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// List all cases with populated customer and agent info (GET /api/cases)
export async function getAllCases(req, res) {
    try {
        const cases = await find()
            .populate('customer_id', 'name contact_info')
            .populate('assigned_to', 'username');
        res.json(cases);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}