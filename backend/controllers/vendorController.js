const pool = require("../config/database");

// Create vendor
exports.createVendor = async (req, res) => {
  try {
    const { name, email, phone, company, address } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO vendors (name, email, phone, company, address) VALUES (?, ?, ?, ?, ?)",
      [name, email, phone, company, address]
    );

    res.status(201).json({
      message: "Vendor created successfully",
      vendor: {
        id: result.insertId,
        name,
        email,
        phone,
        company,
        address,
      },
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ error: "Vendor with this email already exists" });
    }
    console.error("Create vendor error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get all vendors
exports.getAllVendors = async (req, res) => {
  try {
    const [vendors] = await pool.query(
      "SELECT * FROM vendors ORDER BY created_at DESC"
    );
    res.json({ vendors });
  } catch (error) {
    console.error("Get vendors error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get vendor by ID
exports.getVendorById = async (req, res) => {
  try {
    const { id } = req.params;
    const [vendors] = await pool.query("SELECT * FROM vendors WHERE id = ?", [
      id,
    ]);

    if (vendors.length === 0) {
      return res.status(404).json({ error: "Vendor not found" });
    }

    res.json({ vendor: vendors[0] });
  } catch (error) {
    console.error("Get vendor error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Update vendor
exports.updateVendor = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, company, address } = req.body;

    await pool.query(
      "UPDATE vendors SET name = ?, email = ?, phone = ?, company = ?, address = ? WHERE id = ?",
      [name, email, phone, company, address, id]
    );

    res.json({ message: "Vendor updated successfully" });
  } catch (error) {
    console.error("Update vendor error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Delete vendor
exports.deleteVendor = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM vendors WHERE id = ?", [id]);
    res.json({ message: "Vendor deleted successfully" });
  } catch (error) {
    console.error("Delete vendor error:", error);
    res.status(500).json({ error: error.message });
  }
};
