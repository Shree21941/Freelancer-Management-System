CREATE TABLE Contract (
    contract_id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT,
    freelancer_id INT,
    start_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_date DATE,
    payment DECIMAL(10,2),
    CONSTRAINT fk_contract_project FOREIGN KEY (project_id)
        REFERENCES Project(project_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_contract_freelancer FOREIGN KEY (freelancer_id)
        REFERENCES Freelancer(freelancer_id)
        ON DELETE CASCADE
) ENGINE=InnoDB;
