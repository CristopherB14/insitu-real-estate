-- Demo data for the live InSitu demo. Safe to re-run: it only inserts rows that are missing.
-- The demo agent's password hash comes from a random value nobody knows, so the account
-- cannot be used to sign in. Sale prices are in USD; rents are monthly, in ARS.
BEGIN;
INSERT INTO "Inmobiliaria" (id, name, address, "updatedAt") VALUES
  ('inm-demo', 'InSitu Demo Propiedades', 'Av. Corrientes 1234, Buenos Aires', now())
ON CONFLICT (id) DO NOTHING;

INSERT INTO "User" (id, email, name, password, role, "inmobiliariaId", "updatedAt") VALUES
  ('agent-demo', 'agente.demo@insitu.example', 'Lucía Fernández', '$2b$10$S0IR7DHZecxTTC4RtaJ6POny5D0eegggnXT9TKROjmXDuIhI9TOve', 'AGENT', 'inm-demo', now())
ON CONFLICT (id) DO NOTHING;

INSERT INTO "Property" (id, title, description, price, type, operation, address, city, country, m2_total, m2_covered, bedrooms, bathrooms, amenities, latitude, longitude, status, "publishedAt", "updatedAt", "inmobiliariaId", "agentId") VALUES
  ('p-palermo-2amb', 'Departamento luminoso de 2 ambientes en Palermo', 'Living al frente con balcón, cocina integrada y dormitorio con placard. A dos cuadras de Plaza Serrano.', 145000, 'DEPARTMENT', 'SALE', 'Gurruchaga 1800', 'Buenos Aires', 'Argentina', 52, 48, 1, 1, 'Balcón, laundry, SUM', -34.5889, -58.4306, 'PUBLISHED', now() - interval '0 days', now(), 'inm-demo', 'agent-demo'),
  ('p-belgrano-casa', 'Casa con jardín y pileta en Belgrano R', 'Casa de dos plantas en lote propio, cuatro dormitorios, jardín con pileta y quincho.', 520000, 'HOUSE', 'SALE', 'Zapiola 2500', 'Buenos Aires', 'Argentina', 320, 240, 4, 3, 'Pileta, quincho, cochera doble', -34.5655, -58.4686, 'PUBLISHED', now() - interval '1 days', now(), 'inm-demo', 'agent-demo'),
  ('p-caballito-ph', 'PH reciclado con terraza en Caballito', 'PH de tres ambientes sin expensas, terraza propia con parrilla y patio.', 168000, 'PH', 'SALE', 'Rojas 600', 'Buenos Aires', 'Argentina', 95, 78, 2, 1, 'Terraza, parrilla, patio', -34.6166, -58.4402, 'PUBLISHED', now() - interval '2 days', now(), 'inm-demo', 'agent-demo'),
  ('p-nunez-monoamb', 'Monoambiente a estrenar en Núñez', 'Unidad a estrenar con amenities completos, ideal primera vivienda.', 380000, 'DEPARTMENT', 'RENT', 'Av. del Libertador 7200', 'Buenos Aires', 'Argentina', 34, 32, 1, 1, 'Gimnasio, piscina, seguridad 24 h', -34.5446, -58.4629, 'PUBLISHED', now() - interval '3 days', now(), 'inm-demo', 'agent-demo'),
  ('p-microcentro-oficina', 'Oficina equipada en Microcentro', 'Planta libre con dos privados, sala de reuniones y kitchenette. Piso alto con vista.', 1200000, 'OFFICE', 'RENT', 'Florida 500', 'Buenos Aires', 'Argentina', 140, 140, NULL, 2, 'Aire central, internet, recepción', -34.6013, -58.3745, 'PUBLISHED', now() - interval '4 days', now(), 'inm-demo', 'agent-demo'),
  ('p-rosario-depto', 'Departamento frente al río en Rosario', 'Tres ambientes con vista al Paraná, balcón corrido y cochera.', 210000, 'DEPARTMENT', 'SALE', 'Av. Belgrano 700', 'Rosario', 'Argentina', 88, 80, 2, 2, 'Cochera, balcón, seguridad', -32.9423, -60.6319, 'PUBLISHED', now() - interval '5 days', now(), 'inm-demo', 'agent-demo'),
  ('p-cordoba-casa', 'Casa familiar en Cerro de las Rosas, Córdoba', 'Casa de tres dormitorios con parque, galería y parrilla en barrio residencial.', 950000, 'HOUSE', 'RENT', 'Av. Rafael Núñez 4500', 'Córdoba', 'Argentina', 260, 180, 3, 2, 'Parque, galería, parrilla', -31.3561, -64.2384, 'PUBLISHED', now() - interval '6 days', now(), 'inm-demo', 'agent-demo'),
  ('p-recoleta-local', 'Local comercial sobre avenida en Recoleta', 'Local a la calle con vidriera de 8 metros, depósito y baño. Alto tránsito peatonal.', 1800000, 'LOCAL', 'RENT', 'Av. Santa Fe 1900', 'Buenos Aires', 'Argentina', 120, 110, NULL, 1, 'Vidriera, depósito', -34.596, -58.394, 'PUBLISHED', now() - interval '7 days', now(), 'inm-demo', 'agent-demo')
ON CONFLICT (id) DO NOTHING;

INSERT INTO "PropertyPhoto" (id, "propertyId", path, sort) VALUES
  ('p-palermo-2amb-0', 'p-palermo-2amb', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=70&auto=format&fit=crop', 0),
  ('p-palermo-2amb-1', 'p-palermo-2amb', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=70&auto=format&fit=crop', 1),
  ('p-belgrano-casa-0', 'p-belgrano-casa', 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=70&auto=format&fit=crop', 0),
  ('p-belgrano-casa-1', 'p-belgrano-casa', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=70&auto=format&fit=crop', 1),
  ('p-caballito-ph-0', 'p-caballito-ph', 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=70&auto=format&fit=crop', 0),
  ('p-nunez-monoamb-0', 'p-nunez-monoamb', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=70&auto=format&fit=crop', 0),
  ('p-microcentro-oficina-0', 'p-microcentro-oficina', 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=70&auto=format&fit=crop', 0),
  ('p-rosario-depto-0', 'p-rosario-depto', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=70&auto=format&fit=crop', 0),
  ('p-cordoba-casa-0', 'p-cordoba-casa', 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=70&auto=format&fit=crop', 0),
  ('p-recoleta-local-0', 'p-recoleta-local', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=70&auto=format&fit=crop', 0)
ON CONFLICT (id) DO NOTHING;
COMMIT;
