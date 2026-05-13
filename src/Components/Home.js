import React from 'react';
import '../Global.css';
import Navbar from './Navbar';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import Service from './Service';
import Garage from './Garage';
import Technology from './Technology';
import Controlservice from './Controlservice';
import Footer from './Footer';

const Home = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <HowItWorks />
            <Service />
            <Garage />
            <Technology />
            <Controlservice />
            <Footer />
        </div>
    );
};

export default Home;
