

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    gene VARCHAR(35),
    type VARCHAR(35),
    price DECIMAL(8,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0
    );


