// ===== AIESEC NGO Database Management using localStorage =====

class AiesecDatabase {
    constructor() {
        this.init();
    }

    init() {
        // Initialize database with sample data if empty
        if (!localStorage.getItem('causes')) {
            this.initSampleCauses();
        }
        if (!localStorage.getItem('events')) {
            this.initSampleEvents();
        }
        if (!localStorage.getItem('volunteers')) {
            localStorage.setItem('volunteers', JSON.stringify([]));
        }
        if (!localStorage.getItem('registrations')) {
            localStorage.setItem('registrations', JSON.stringify([]));
        }
        if (!localStorage.getItem('contacts')) {
            localStorage.setItem('contacts', JSON.stringify([]));
        }
    }

    initSampleCauses() {
        const sampleCauses = [
            {
                id: '1',
                title: 'Educación para Todos',
                category: 'educacion',
                description: 'Llevando educación de calidad a comunidades vulnerables. Ayudamos a niños y jóvenes a acceder a recursos educativos y mentorías.',
                image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
                participants: 245,
                goal: 500,
                progress: 49,
                location: 'Global',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                title: 'Reforestación Amazónica',
                category: 'medio-ambiente',
                description: 'Protegiendo y restaurando los bosques amazónicos. Plantamos árboles y educamos sobre la importancia de la conservación.',
                image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800',
                participants: 180,
                goal: 300,
                progress: 60,
                location: 'Brasil, Colombia, Perú',
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                title: 'Salud Comunitaria',
                category: 'salud',
                description: 'Brindando atención médica básica y educación en salud a comunidades rurales sin acceso a servicios médicos.',
                image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
                participants: 156,
                goal: 400,
                progress: 39,
                location: 'América Latina',
                createdAt: new Date().toISOString()
            },
            {
                id: '4',
                title: 'Desarrollo de Liderazgo Juvenil',
                category: 'comunidad',
                description: 'Empoderando a jóvenes líderes a través de programas de capacitación y desarrollo de habilidades.',
                image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800',
                participants: 320,
                goal: 500,
                progress: 64,
                location: 'Global',
                createdAt: new Date().toISOString()
            },
            {
                id: '5',
                title: 'Agua Limpia para Todos',
                category: 'medio-ambiente',
                description: 'Instalando sistemas de purificación de agua en comunidades que carecen de acceso a agua potable segura.',
                image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800',
                participants: 198,
                goal: 350,
                progress: 56,
                location: 'África y Asia',
                createdAt: new Date().toISOString()
            },
            {
                id: '6',
                title: 'Igualdad de Género',
                category: 'comunidad',
                description: 'Promoviendo la igualdad de género y el empoderamiento de mujeres en el ámbito laboral y educativo.',
                image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800',
                participants: 267,
                goal: 400,
                progress: 67,
                location: 'Global',
                createdAt: new Date().toISOString()
            },
            {
                id: '7',
                title: 'Alfabetización Digital',
                category: 'educacion',
                description: 'Enseñando habilidades digitales esenciales a comunidades marginadas para reducir la brecha tecnológica.',
                image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800',
                participants: 143,
                goal: 300,
                progress: 48,
                location: 'Latinoamérica',
                createdAt: new Date().toISOString()
            },
            {
                id: '8',
                title: 'Nutrición Infantil',
                category: 'salud',
                description: 'Combatiendo la desnutrición infantil mediante programas de alimentación y educación nutricional.',
                image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800',
                participants: 211,
                goal: 450,
                progress: 47,
                location: 'América Central',
                createdAt: new Date().toISOString()
            }
        ];

        localStorage.setItem('causes', JSON.stringify(sampleCauses));
    }

    initSampleEvents() {
        const sampleEvents = [
            {
                id: '1',
                title: 'Cumbre de Liderazgo Juvenil 2025',
                date: '2025-03-15',
                time: '09:00',
                location: 'Ciudad de México, México',
                description: 'Únete a líderes jóvenes de todo el mundo en esta cumbre de tres días sobre desarrollo sostenible y liderazgo social.',
                image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
                category: 'conferencia',
                spots: 200,
                registered: 87,
                virtual: false,
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                title: 'Taller de Emprendimiento Social',
                date: '2025-02-20',
                time: '14:00',
                location: 'Online',
                description: 'Aprende a crear empresas con impacto social positivo. Mentorías con emprendedores exitosos.',
                image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
                category: 'taller',
                spots: 100,
                registered: 45,
                virtual: true,
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                title: 'Maratón de Voluntariado Global',
                date: '2025-04-22',
                time: '08:00',
                location: 'Múltiples Ciudades',
                description: 'Un día dedicado a hacer la diferencia en tu comunidad local. Actividades en más de 100 ciudades.',
                image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800',
                category: 'voluntariado',
                spots: 5000,
                registered: 2341,
                virtual: false,
                createdAt: new Date().toISOString()
            },
            {
                id: '4',
                title: 'Webinar: ODS y Juventud',
                date: '2025-02-10',
                time: '18:00',
                location: 'Online',
                description: 'Descubre cómo los jóvenes están contribuyendo a los Objetivos de Desarrollo Sostenible de la ONU.',
                image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800',
                category: 'webinar',
                spots: 500,
                registered: 312,
                virtual: true,
                createdAt: new Date().toISOString()
            },
            {
                id: '5',
                title: 'Hackathon para el Bien Social',
                date: '2025-03-08',
                time: '10:00',
                location: 'Bogotá, Colombia',
                description: '48 horas creando soluciones tecnológicas para desafíos sociales. Premios y mentorías incluidos.',
                image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
                category: 'hackathon',
                spots: 150,
                registered: 89,
                virtual: false,
                createdAt: new Date().toISOString()
            },
            {
                id: '6',
                title: 'Feria de Intercambio Cultural',
                date: '2025-05-01',
                time: '11:00',
                location: 'Buenos Aires, Argentina',
                description: 'Celebra la diversidad cultural con actividades, comida y presentaciones de todo el mundo.',
                image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800',
                category: 'festival',
                spots: 300,
                registered: 156,
                virtual: false,
                createdAt: new Date().toISOString()
            }
        ];

        localStorage.setItem('events', JSON.stringify(sampleEvents));
    }

    // Volunteer/User methods
    registerVolunteer(volunteerData) {
        const volunteers = this.getVolunteers();
        const existingVolunteer = volunteers.find(v => v.email === volunteerData.email);

        if (existingVolunteer) {
            return { success: false, message: 'Este email ya está registrado' };
        }

        const newVolunteer = {
            id: Date.now().toString(),
            ...volunteerData,
            createdAt: new Date().toISOString()
        };

        volunteers.push(newVolunteer);
        localStorage.setItem('volunteers', JSON.stringify(volunteers));

        // Auto-login
        localStorage.setItem('currentUser', JSON.stringify(newVolunteer));

        return { success: true, volunteer: newVolunteer };
    }

    authenticateVolunteer(email, password) {
        const volunteers = this.getVolunteers();
        const volunteer = volunteers.find(v => v.email === email && v.password === password);

        if (volunteer) {
            localStorage.setItem('currentUser', JSON.stringify(volunteer));
            return { success: true, volunteer };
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

    getVolunteers() {
        const volunteersStr = localStorage.getItem('volunteers');
        return volunteersStr ? JSON.parse(volunteersStr) : [];
    }

    // Cause methods
    getCauses() {
        const causesStr = localStorage.getItem('causes');
        return causesStr ? JSON.parse(causesStr) : [];
    }

    getCauseById(id) {
        const causes = this.getCauses();
        return causes.find(c => c.id === id);
    }

    getCausesByCategory(category) {
        const causes = this.getCauses();
        if (category === 'all') return causes;
        return causes.filter(c => c.category === category);
    }

    joinCause(causeId, userId) {
        const registrations = this.getRegistrations();
        const existing = registrations.find(r => r.causeId === causeId && r.userId === userId);

        if (existing) {
            return { success: false, message: 'Ya estás registrado en esta causa' };
        }

        const registration = {
            id: Date.now().toString(),
            causeId,
            userId,
            registeredAt: new Date().toISOString()
        };

        registrations.push(registration);
        localStorage.setItem('registrations', JSON.stringify(registrations));

        // Update cause participants
        const causes = this.getCauses();
        const cause = causes.find(c => c.id === causeId);
        if (cause) {
            cause.participants += 1;
            cause.progress = Math.round((cause.participants / cause.goal) * 100);
            localStorage.setItem('causes', JSON.stringify(causes));
        }

        return { success: true, registration };
    }

    // Event methods
    getEvents() {
        const eventsStr = localStorage.getItem('events');
        return eventsStr ? JSON.parse(eventsStr) : [];
    }

    getEventById(id) {
        const events = this.getEvents();
        return events.find(e => e.id === id);
    }

    registerForEvent(eventId, userId, userData) {
        const registrations = this.getRegistrations();
        const existing = registrations.find(r => r.eventId === eventId && r.userId === userId);

        if (existing) {
            return { success: false, message: 'Ya estás registrado en este evento' };
        }

        const registration = {
            id: Date.now().toString(),
            eventId,
            userId,
            ...userData,
            registeredAt: new Date().toISOString()
        };

        registrations.push(registration);
        localStorage.setItem('registrations', JSON.stringify(registrations));

        // Update event registered count
        const events = this.getEvents();
        const event = events.find(e => e.id === eventId);
        if (event) {
            event.registered += 1;
            localStorage.setItem('events', JSON.stringify(events));
        }

        return { success: true, registration };
    }

    getRegistrations() {
        const registrationsStr = localStorage.getItem('registrations');
        return registrationsStr ? JSON.parse(registrationsStr) : [];
    }

    getUserRegistrations(userId) {
        const registrations = this.getRegistrations();
        return registrations.filter(r => r.userId === userId);
    }

    // Contact methods
    saveContact(contactData) {
        const contacts = this.getContacts();
        const newContact = {
            id: Date.now().toString(),
            ...contactData,
            createdAt: new Date().toISOString()
        };

        contacts.push(newContact);
        localStorage.setItem('contacts', JSON.stringify(contacts));
        return { success: true, contact: newContact };
    }

    getContacts() {
        const contactsStr = localStorage.getItem('contacts');
        return contactsStr ? JSON.parse(contactsStr) : [];
    }
}

// Initialize database
const db = new AiesecDatabase();
