// ===== Database Management using localStorage =====

class Database {
    constructor() {
        this.init();
    }

    init() {
        // Initialize database with sample data if empty
        if (!localStorage.getItem('properties')) {
            this.initSampleData();
        }
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([]));
        }
    }

    initSampleData() {
        const sampleProperties = [
            {
                id: '1',
                title: 'Hermosa Casa Moderna con Jardín',
                type: 'casa',
                transaction: 'venta',
                price: 250000,
                area: 180,
                bedrooms: 3,
                bathrooms: 2,
                parking: 2,
                location: 'Ciudad de México, Polanco',
                lat: 19.4326,
                lng: -99.1332,
                description: 'Espectacular casa moderna de 3 plantas con amplios espacios, acabados de primera calidad, cocina integral, jardín amplio y terraza. Ubicada en zona residencial exclusiva con seguridad 24/7.',
                images: [
                    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
                    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
                    'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800'
                ],
                features: ['Jardín', 'Terraza', 'Seguridad 24/7', 'Cocina Integral', 'Estacionamiento'],
                ownerId: 'demo',
                ownerName: 'Juan Pérez',
                ownerEmail: 'juan@example.com',
                ownerPhone: '+52 555 123 4567',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                title: 'Apartamento Céntrico Amueblado',
                type: 'apartamento',
                transaction: 'alquiler',
                price: 1200,
                area: 85,
                bedrooms: 2,
                bathrooms: 1,
                parking: 1,
                location: 'Guadalajara, Centro',
                lat: 20.6597,
                lng: -103.3496,
                description: 'Acogedor apartamento completamente amueblado en el corazón de la ciudad. Incluye todos los servicios, ideal para profesionales o estudiantes. Cerca de transporte público y centros comerciales.',
                images: [
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
                    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
                ],
                features: ['Amueblado', 'Servicios Incluidos', 'Transporte Cercano', 'Gimnasio', 'Elevador'],
                ownerId: 'demo',
                ownerName: 'María García',
                ownerEmail: 'maria@example.com',
                ownerPhone: '+52 555 234 5678',
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                title: 'Local Comercial en Zona Premium',
                type: 'comercial',
                transaction: 'alquiler',
                price: 3500,
                area: 120,
                bedrooms: 0,
                bathrooms: 2,
                parking: 3,
                location: 'Monterrey, San Pedro',
                lat: 25.6866,
                lng: -100.3161,
                description: 'Excelente local comercial en zona de alto tráfico. Ideal para restaurante, oficina o tienda. Incluye estacionamiento privado, dos baños y área de bodega.',
                images: [
                    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
                    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800',
                    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'
                ],
                features: ['Zona Premium', 'Alto Tráfico', 'Estacionamiento', 'Bodega', 'Dos Baños'],
                ownerId: 'demo',
                ownerName: 'Carlos Rodríguez',
                ownerEmail: 'carlos@example.com',
                ownerPhone: '+52 555 345 6789',
                createdAt: new Date().toISOString()
            },
            {
                id: '4',
                title: 'Casa de Playa con Vista al Mar',
                type: 'casa',
                transaction: 'venta',
                price: 450000,
                area: 220,
                bedrooms: 4,
                bathrooms: 3,
                parking: 2,
                location: 'Cancún, Zona Hotelera',
                lat: 21.1619,
                lng: -86.8515,
                description: 'Increíble casa frente al mar con 4 habitaciones, piscina privada, terraza con vista panorámica al Caribe. Perfecta para vivir o como inversión turística.',
                images: [
                    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
                    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
                    'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800'
                ],
                features: ['Vista al Mar', 'Piscina', 'Terraza', 'Playa Privada', 'Acabados de Lujo'],
                ownerId: 'demo',
                ownerName: 'Ana Martínez',
                ownerEmail: 'ana@example.com',
                ownerPhone: '+52 555 456 7890',
                createdAt: new Date().toISOString()
            },
            {
                id: '5',
                title: 'Departamento Moderno con Amenidades',
                type: 'apartamento',
                transaction: 'venta',
                price: 180000,
                area: 95,
                bedrooms: 2,
                bathrooms: 2,
                parking: 1,
                location: 'Puebla, Angelópolis',
                lat: 19.0414,
                lng: -98.2063,
                description: 'Moderno departamento en torre exclusiva con gimnasio, alberca, salón de eventos y seguridad 24/7. Excelente ubicación cerca de centros comerciales y escuelas.',
                images: [
                    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
                    'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800',
                    'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'
                ],
                features: ['Gimnasio', 'Alberca', 'Seguridad 24/7', 'Salón de Eventos', 'Roof Garden'],
                ownerId: 'demo',
                ownerName: 'Luis Hernández',
                ownerEmail: 'luis@example.com',
                ownerPhone: '+52 555 567 8901',
                createdAt: new Date().toISOString()
            },
            {
                id: '6',
                title: 'Terreno Comercial en Avenida Principal',
                type: 'terreno',
                transaction: 'venta',
                price: 350000,
                area: 500,
                bedrooms: 0,
                bathrooms: 0,
                parking: 0,
                location: 'Querétaro, Centro Sur',
                lat: 20.5888,
                lng: -100.3899,
                description: 'Excelente terreno comercial de 500m² sobre avenida principal. Ideal para desarrollo comercial o residencial. Cuenta con todos los servicios.',
                images: [
                    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
                    'https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800',
                    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800'
                ],
                features: ['Avenida Principal', 'Todos los Servicios', 'Uso Comercial', 'Zonificación Mixta'],
                ownerId: 'demo',
                ownerName: 'Roberto Sánchez',
                ownerEmail: 'roberto@example.com',
                ownerPhone: '+52 555 678 9012',
                createdAt: new Date().toISOString()
            }
        ];

        localStorage.setItem('properties', JSON.stringify(sampleProperties));
    }

    // User methods
    createUser(userData) {
        const users = this.getUsers();
        const existingUser = users.find(u => u.email === userData.email);

        if (existingUser) {
            return { success: false, message: 'Este email ya está registrado' };
        }

        const newUser = {
            id: Date.now().toString(),
            name: userData.name,
            email: userData.email,
            phone: userData.phone,
            password: userData.password, // In production, this should be hashed
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        return { success: true, user: newUser };
    }

    authenticateUser(email, password) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Store current session
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, user };
        }

        return { success: false, message: 'Email o contraseña incorrectos' };
    }

    getCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    }

    logout() {
        localStorage.removeItem('currentUser');
    }

    getUsers() {
        const usersStr = localStorage.getItem('users');
        return usersStr ? JSON.parse(usersStr) : [];
    }

    // Property methods
    createProperty(propertyData, user) {
        const properties = this.getProperties();

        const newProperty = {
            id: Date.now().toString(),
            ...propertyData,
            ownerId: user.id,
            ownerName: user.name,
            ownerEmail: user.email,
            ownerPhone: user.phone,
            createdAt: new Date().toISOString()
        };

        properties.push(newProperty);
        localStorage.setItem('properties', JSON.stringify(properties));
        return { success: true, property: newProperty };
    }

    getProperties() {
        const propertiesStr = localStorage.getItem('properties');
        return propertiesStr ? JSON.parse(propertiesStr) : [];
    }

    getPropertyById(id) {
        const properties = this.getProperties();
        return properties.find(p => p.id === id);
    }

    getPropertiesByOwner(ownerId) {
        const properties = this.getProperties();
        return properties.filter(p => p.ownerId === ownerId);
    }

    updateProperty(id, updates) {
        const properties = this.getProperties();
        const index = properties.findIndex(p => p.id === id);

        if (index !== -1) {
            properties[index] = { ...properties[index], ...updates };
            localStorage.setItem('properties', JSON.stringify(properties));
            return { success: true, property: properties[index] };
        }

        return { success: false, message: 'Propiedad no encontrada' };
    }

    deleteProperty(id) {
        const properties = this.getProperties();
        const filtered = properties.filter(p => p.id !== id);

        if (filtered.length < properties.length) {
            localStorage.setItem('properties', JSON.stringify(filtered));
            return { success: true };
        }

        return { success: false, message: 'Propiedad no encontrada' };
    }

    searchProperties(filters) {
        let properties = this.getProperties();

        if (filters.location) {
            properties = properties.filter(p =>
                p.location.toLowerCase().includes(filters.location.toLowerCase())
            );
        }

        if (filters.type) {
            properties = properties.filter(p => p.type === filters.type);
        }

        if (filters.transaction) {
            properties = properties.filter(p => p.transaction === filters.transaction);
        }

        if (filters.minPrice) {
            properties = properties.filter(p => p.price >= parseFloat(filters.minPrice));
        }

        if (filters.maxPrice) {
            properties = properties.filter(p => p.price <= parseFloat(filters.maxPrice));
        }

        return properties;
    }
}

// Initialize database
const db = new Database();
