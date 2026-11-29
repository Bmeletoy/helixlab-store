USE helixlab;

INSERT INTO products (name, gene, type, price, stock)
VALUES ('TP53 HUMAN ANTIBODY', 'TP53', 'Antibody', 329, 30),
        ('BRCA1 cDNA Clone', 'BRCA1', 'cDNA Clone', 450, 45) ,
        ('EGFR Recombinant Protein', 'EGFR', 'Protein', 289, 60);


DESCRIBE products;
SELECT * FROM products;