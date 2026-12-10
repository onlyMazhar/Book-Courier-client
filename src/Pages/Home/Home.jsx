import React from 'react';
import Container from '../../Components/Container';
import Banner from './Banner/Banner';
import LatestBooks from './LatestBooks/LatestBooks';
import CoverageMap from './Coverage/CoverageMap';
import WhyChooseUs from './WhyChooseUs/WhyChooseUs';
import HowItWorks from './HowItWorks/HowItWorks';
import ImpactStats from './ImpactStats/ImpactStats';
import Testimonials from './Testimonials/Testimonials';
import RequestBookForm from './RequestBookForm/RequestBookForm';
import BookCategories from './BookCategories/BookCategories';
import FeaturedServices from './FeaturedServices/FeaturedServices';
import BookHighlights from './BookHighlights/BookHighlights';
import BlogSection from './BlogSection/BlogSection';
import Newsletter from './Newsletter/Newsletter';
import FAQ from './FAQ/FAQ';
import CallToAction from './CallToAction/CallToAction';
import ScrollIndicator from './ScrollIndicator/ScrollIndicator';

const Home = () => {
    return (
        <div className="edu-home">
            {/* Hero (cream) */}
            <section className="section-cream py-12 md:py-16">
                <Container>
                    <Banner />
                </Container>
            </section>

            {/* Latest Books Catalog Preview (white) */}
            <section className="section-white py-16 border-y-2 border-[#e2e8f0]">
                <Container>
                    <LatestBooks />
                </Container>
            </section>

            {/* Benefits / Why Choose Us (cream) */}
            <section className="section-cream py-16">
                <Container>
                    <WhyChooseUs />
                </Container>
            </section>

            {/* Book Categories (white) */}
            <section className="section-white py-16 border-y-2 border-[#e2e8f0]">
                <Container>
                    <BookCategories />
                </Container>
            </section>

            {/* How It Works (cream) */}
            <section className="section-cream py-16">
                <Container>
                    <HowItWorks />
                </Container>
            </section>

            {/* Featured Services & Impact (white) */}
            <section className="section-white py-16 border-y-2 border-[#e2e8f0]">
                <Container>
                    <FeaturedServices />
                    <div className="mt-12">
                        <ImpactStats />
                    </div>
                </Container>
            </section>

            {/* Book Highlights (cream) */}
            <section className="section-cream py-16">
                <Container>
                    <BookHighlights />
                </Container>
            </section>

            {/* Coverage Map (white) */}
            <section className="section-white py-16 border-y-2 border-[#e2e8f0]">
                <Container>
                    <CoverageMap />
                </Container>
            </section>

            {/* Testimonials (cream) */}
            <section className="section-cream py-16">
                <Container>
                    <Testimonials />
                </Container>
            </section>

            {/* Blog & FAQ (white) */}
            <section className="section-white py-16 border-y-2 border-[#e2e8f0]">
                <Container>
                    <BlogSection />
                    <div className="mt-16">
                        <FAQ />
                    </div>
                </Container>
            </section>

            {/* Newsletter & Request Book Form (cream) */}
            <section className="section-cream py-16">
                <Container>
                    <Newsletter />
                    <div className="mt-16">
                        <RequestBookForm />
                    </div>
                </Container>
            </section>

            {/* Enrollment CTA (blue band) */}
            <section className="section-blue py-16 border-t-[3px] border-[var(--text)]">
                <Container>
                    <CallToAction />
                </Container>
            </section>
        </div>
    );
};

export default Home;