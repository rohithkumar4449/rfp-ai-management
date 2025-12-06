const pool = require("../config/database");

const createTables = async () => {
  try {
    // Create vendors table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS vendors (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone VARCHAR(50),
        company VARCHAR(255),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create rfps table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS rfps (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        requirements JSON,
        budget DECIMAL(15, 2),
        deadline DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status ENUM('draft', 'sent', 'closed') DEFAULT 'draft'
      )
    `);

    // Create rfp_vendors (many-to-many relationship)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS rfp_vendors (
        id INT AUTO_INCREMENT PRIMARY KEY,
        rfp_id INT NOT NULL,
        vendor_id INT NOT NULL,
        sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (rfp_id) REFERENCES rfps(id) ON DELETE CASCADE,
        FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE,
        UNIQUE KEY unique_rfp_vendor (rfp_id, vendor_id)
      )
    `);

    // Create proposals table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS proposals (
        id INT AUTO_INCREMENT PRIMARY KEY,
        rfp_id INT NOT NULL,
        vendor_id INT NOT NULL,
        content TEXT,
        parsed_data JSON,
        total_price DECIMAL(15, 2),
        delivery_time VARCHAR(100),
        warranty VARCHAR(100),
        payment_terms VARCHAR(100),
        ai_score DECIMAL(5, 2),
        ai_summary TEXT,
        received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (rfp_id) REFERENCES rfps(id) ON DELETE CASCADE,
        FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE
      )
    `);

    console.log("✅ All tables created successfully");
  } catch (error) {
    console.error("❌ Error creating tables:", error.message);
    throw error;
  }
};

module.exports = { createTables };
