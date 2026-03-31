const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load models
const User = require('./models/User');
const Service = require('./models/Service');
const Booking = require('./models/Booking');
const Review = require('./models/Review');

// Load env vars
dotenv.config({ path: require('path').join(__dirname, '.env') });

// Connect to DB
mongoose.connect(process.env.MONGO_URI);

const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany();
        await Service.deleteMany();
        await Booking.deleteMany();
        await Review.deleteMany();

        console.log('Data cleared...');

        // Create Admin
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@serveease.com',
            password: 'admin123', // Will be hashed by pre-save hook
            role: 'admin',
            phone: '9876543210',
            address: '123 Admin St, City'
        });

        // Create Users
        const users = await User.create([
            {
                name: 'John Doe',
                email: 'john@gmail.com',
                password: 'password123',
                phone: '1112223333',
                address: '101 User Ave, Suburb'
            },
            {
                name: 'Jane Smith',
                email: 'jane@gmail.com',
                password: 'password123',
                phone: '4445556666',
                address: '202 Client Rd, Town'
            }
        ]);

        // Create Services
        const services = await Service.create([
            {
                title: 'Professional Plumbing',
                description: 'Full house plumbing inspection and repair. Fix leaks, taps, and pipes.',
                category: 'plumber',
                price: 500,
                providerName: 'Deepak Kumar',
                image: 'https://images.unsplash.com/photo-1504148455328-4972bbf67440?q=80&w=800'
            },
            {
                title: 'Emergency Electrician',
                description: 'Complete electrical wiring, fixing short circuits, and appliance repair.',
                category: 'electrician',
                price: 450,
                providerName: 'Amit Singh',
                image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800'
            },
            {
                title: 'Deep Home Cleaning',
                description: 'Kitchen, bathroom, and living room deep cleaning using eco-friendly products.',
                category: 'cleaner',
                price: 1200,
                providerName: 'Sunita Sharma',
                image: 'https://images.unsplash.com/photo-1581578731522-745d05ad9724?q=80&w=800'
            },
            {
                title: 'Furniture Carpentry',
                description: 'Repairing old furniture, assembling new pieces, and custom woodwork.',
                category: 'carpenter',
                price: 600,
                providerName: 'Ramesh Mistri',
                image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800'
            },
            {
                title: 'AC Gas Refill & Repair',
                description: 'Complete AC servicing, gas refilling, and cooling efficiency check.',
                category: 'ac technician',
                price: 1500,
                providerName: 'Vijay Technics',
                image: 'https://images.unsplash.com/photo-1599933023573-04d80583b4b8?q=80&w=800'
            },
            {
                 title: 'Professional Home Painting',
                 description: 'High-quality wall painting, textures and wood finishes for your modern home.',
                 category: 'painter',
                 price: 2500,
                 providerName: 'ColorMasters Guru',
                 image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=800'
            }
        ]);

        console.log('Sample data seeded successfully!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
