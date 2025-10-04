-- 1. Freelancers
CREATE TABLE Freelancer (
    freelancer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    skills TEXT,
    rating DECIMAL(2,1),
    email VARCHAR(100) UNIQUE NOT NULL
) ENGINE=InnoDB;

-- 2. Freelancer Skills (each skill stored separately)
CREATE TABLE FreelancerSkill (
    skill_id INT AUTO_INCREMENT PRIMARY KEY,
    freelancer_id INT NOT NULL,
    skill VARCHAR(100) NOT NULL,
    FOREIGN KEY (freelancer_id) REFERENCES Freelancer(freelancer_id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Clients
CREATE TABLE Client (
    client_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    company VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL
) ENGINE=InnoDB;

-- 4. Projects
CREATE TABLE Project (
    project_id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    budget DECIMAL(10,2),
    status VARCHAR(50) DEFAULT 'Open',
    CONSTRAINT fk_project_client FOREIGN KEY (client_id)
        REFERENCES Client(client_id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Proposals
CREATE TABLE Proposal (
    proposal_id INT AUTO_INCREMENT PRIMARY KEY,
    freelancer_id INT,
    project_id INT,
    bid_amount DECIMAL(10,2),
    proposal_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_proposal_freelancer FOREIGN KEY (freelancer_id)
        REFERENCES Freelancer(freelancer_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_proposal_project FOREIGN KEY (project_id)
        REFERENCES Project(project_id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Contracts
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

