import { PiDesktop, PiLaptop, PiPrinter, PiWrench } from 'react-icons/pi';

export const categories = [
    { id: '1', name: 'Computers', icon: PiDesktop, count: '120+', slug: 'computers', color: '#10B981' },
    { id: '2', name: 'Laptops', icon: PiLaptop, count: '80+', slug: 'laptops', color: '#3B82F6' },
    { id: '3', name: 'Printers', icon: PiPrinter, count: '40+', slug: 'printers', color: '#F59E0B' },
    { id: '4', name: 'Accessories', icon: PiWrench, count: '150+', slug: 'accessories', color: '#6366F1' },
    { id: '5', name: 'Services', icon: PiWrench, count: 'Available', slug: 'services', color: '#EF4444' },
];

export const products = [
    // Computers
    {
        id: '1',
        name: 'Greenpa X1 Custom PC',
        price: 45000,
        category: 'computers',
        image: 'https://placehold.co/400x300/10B981/FFFFFF/png?text=Greenpa+X1',
        rating: 4.8,
        reviews: 124,
        badge: 'Best Seller'
    },
    {
        id: '2',
        name: 'Office Pro Desktop i5',
        price: 32500,
        category: 'computers',
        image: 'https://placehold.co/400x300/E5E7EB/1F2937/png?text=Office+Desktop',
        rating: 4.5,
        reviews: 45,
    },
    {
        id: '3',
        name: 'Rog Strix Gaming Tower',
        price: 115000,
        category: 'computers',
        image: 'https://placehold.co/400x300/EF4444/FFFFFF/png?text=Gaming+Tower',
        rating: 5.0,
        reviews: 82,
        badge: 'Top Rated'
    },
    {
        id: '4',
        name: 'All-in-One Home PC',
        price: 38900,
        category: 'computers',
        image: 'https://placehold.co/400x300/3B82F6/FFFFFF/png?text=AIO+PC',
        rating: 4.6,
        reviews: 29,
    },

    // Laptops
    {
        id: '11',
        name: 'Dell XPS 13 Plus',
        price: 125000,
        category: 'laptops',
        image: 'https://placehold.co/400x300/E5E7EB/1F2937/png?text=Dell+XPS+13',
        rating: 4.9,
        reviews: 89,
        badge: 'New Arrival'
    },
    {
        id: '12',
        name: 'MacBook Air M2',
        price: 95000,
        category: 'laptops',
        image: 'https://placehold.co/400x300/F3F4F6/1F2937/png?text=MacBook+Air',
        rating: 4.9,
        reviews: 310,
    },
    {
        id: '13',
        name: 'HP Pavilion 15',
        price: 54999,
        category: 'laptops',
        image: 'https://placehold.co/400x300/3B82F6/FFFFFF/png?text=HP+Pavilion',
        rating: 4.4,
        reviews: 156,
        badge: 'Value Pick'
    },
    {
        id: '14',
        name: 'Lenovo ThinkPad E14',
        price: 62500,
        category: 'laptops',
        image: 'https://placehold.co/400x300/111827/FFFFFF/png?text=ThinkPad',
        rating: 4.8,
        reviews: 210,
    },
    {
        id: '15',
        name: 'Acer Nitro 5 Gaming',
        price: 72000,
        category: 'laptops',
        image: 'https://placehold.co/400x300/DC2626/FFFFFF/png?text=Acer+Nitro',
        rating: 4.6,
        reviews: 98,
    },

    // Printers
    {
        id: '21',
        name: 'HP LaserJet Pro M126nw',
        price: 18500,
        category: 'printers',
        image: 'https://placehold.co/400x300/E5E7EB/1F2937/png?text=HP+LaserJet',
        rating: 4.5,
        reviews: 56,
        badge: 'Best Seller'
    },
    {
        id: '22',
        name: 'Epson EcoTank L3250',
        price: 14000,
        category: 'printers',
        image: 'https://placehold.co/400x300/3B82F6/FFFFFF/png?text=Epson+EcoTank',
        rating: 4.6,
        reviews: 98,
    },
    {
        id: '23',
        name: 'Canon PIXMA G3020',
        price: 13500,
        category: 'printers',
        image: 'https://placehold.co/400x300/EF4444/FFFFFF/png?text=Canon+PIXMA',
        rating: 4.3,
        reviews: 34,
    },
    {
        id: '24',
        name: 'Brother HL-L2321D',
        price: 11200,
        category: 'printers',
        image: 'https://placehold.co/400x300/E5E7EB/1F2937/png?text=Brother+Laser',
        rating: 4.7,
        reviews: 112,
    },

    // Accessories
    {
        id: '31',
        name: 'Logitech MX Master 3S',
        price: 9995,
        category: 'accessories',
        image: 'https://placehold.co/400x300/1F2937/FFFFFF/png?text=MX+Master+3S',
        rating: 4.9,
        reviews: 230,
        badge: 'Trending'
    },
    {
        id: '32',
        name: 'TP-Link Archer AX55 Wi-Fi 6 Router',
        price: 8999,
        category: 'accessories',
        image: 'https://placehold.co/400x300/3B82F6/FFFFFF/png?text=WiFi+6+Router',
        rating: 4.8,
        reviews: 342,
        badge: 'Best Connection'
    },
    {
        id: '33',
        name: 'Samsung T7 SSD 1TB',
        price: 10500,
        category: 'accessories',
        image: 'https://placehold.co/400x300/3B82F6/FFFFFF/png?text=Samsung+SSD',
        rating: 4.8,
        reviews: 300,
        badge: 'Fast Selling'
    },
    {
        id: '34',
        name: 'D-Link CAT6 Ethernet Cable (10m)',
        price: 450,
        category: 'accessories',
        image: 'https://placehold.co/400x300/2563EB/FFFFFF/png?text=CAT6+Cable',
        rating: 4.7,
        reviews: 850,
    },
    {
        id: '35',
        name: 'Logitech C920 Webcam',
        price: 6495,
        category: 'accessories',
        image: 'https://placehold.co/400x300/E5E7EB/1F2937/png?text=Webcam+C920',
        rating: 4.5,
        reviews: 190,
    },
    {
        id: '36',
        name: 'Aluminum Laptop Stand',
        price: 1299,
        category: 'accessories',
        image: 'https://placehold.co/400x300/E5E7EB/1F2937/png?text=Laptop+Stand',
        rating: 4.6,
        reviews: 450,
        badge: 'Best Seller'
    },
    {
        id: '37',
        name: 'SanDisk Ultra Dual Drive 64GB',
        price: 850,
        category: 'accessories',
        image: 'https://placehold.co/400x300/EF4444/FFFFFF/png?text=USB+Drive',
        rating: 4.6,
        reviews: 1200,
    },
    {
        id: '38',
        name: '7-in-1 USB-C Hub',
        price: 2499,
        category: 'accessories',
        image: 'https://placehold.co/400x300/4B5563/FFFFFF/png?text=USB-C+Hub',
        rating: 4.7,
        reviews: 135,
    },
    {
        id: '39',
        name: 'Screen Cleaning Kit',
        price: 299,
        category: 'accessories',
        image: 'https://placehold.co/400x300/10B981/FFFFFF/png?text=Cleaning+Kit',
        rating: 4.4,
        reviews: 560,
    }
];

export const services = [
    {
        id: '1',
        title: 'On-site Repair',
        desc: 'Expert technicians at your doorstep within 24 hours.',
        icon: 'wrench', // PiWrench
        price: 'Starts @ ₹499'
    },
    {
        id: '2',
        title: 'Annual Maintenance',
        desc: 'Comprehensive coverage for your Office IT infrastructure.',
        icon: 'calendar', // PiCalendarCheck
        price: 'Custom Plans'
    },
    {
        id: '3',
        title: 'Data Recovery',
        desc: 'Secure data retrieval from damaged hard drives & SSDs.',
        icon: 'hard-drive', // PiHardDrives
        price: 'Assessment Free'
    },
    {
        id: '4',
        title: 'Enterprise Networking',
        desc: 'Setup & Support for Servers, Switches, and Routers.',
        icon: 'globe', // PiGlobe
        price: 'Project Basis'
    },
    {
        id: '5',
        title: 'Home Office Setup',
        desc: 'Complete WFH infrastructure planning and installation.',
        icon: 'house', // PiHouse
        price: 'Starts @ ₹1999'
    }
];
