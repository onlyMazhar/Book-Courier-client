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
            {/* Hero (page) */}
            <section className="section-page py-12 md:py-16">
                <Container>
                    <Banner />
                </Container>
            </section>

            {/* Latest Books Catalog Preview (surface) */}
            <section className="section-surface py-16 border-y-2 border-[var(--border-subtle)]">
                <Container>
                    <LatestBooks />
                </Container>
            </section>

            {/* Benefits / Why Choose Us (page) */}
            <section className="section-page py-16">
                <Container>
                    <WhyChooseUs />
                </Container>
            </section>

            {/* Book Categories (surface) */}
            <section className="section-surface py-16 border-y-2 border-[var(--border-subtle)]">
                <Container>
                    <BookCategories />
                </Container>
            </section>

            {/* How It Works (page) */}
            <section className="section-page py-16">
                <Container>
                    <HowItWorks />
                </Container>
            </section>

            {/* Featured Services & Impact (surface) */}
            <section className="section-surface py-16 border-y-2 border-[var(--border-subtle)]">
                <Container>
                    <FeaturedServices />
                    <div className="mt-12">
                        <ImpactStats />
                    </div>
                </Container>
            </section>

            {/* Book Highlights (page) */}
            <section className="section-page py-16">
                <Container>
                    <BookHighlights />
                </Container>
            </section>

            {/* Coverage Map (surface) */}
            <section className="section-surface py-16 border-y-2 border-[var(--border-subtle)]">
                <Container>
                    <CoverageMap />
                </Container>
            </section>

            {/* Testimonials (page) */}
            <section className="section-page py-16">
                <Container>
                    <Testimonials />
                </Container>
            </section>

            {/* Blog & FAQ (surface) */}
            <section className="section-surface py-16 border-y-2 border-[var(--border-subtle)]">
                <Container>
                    <BlogSection />
                    <div className="mt-16">
                        <FAQ />
                    </div>
                </Container>
            </section>

            {/* Newsletter & Request Book Form (page) */}
            <section className="section-page py-16">
                <Container>
                    <Newsletter />
                    <div className="mt-16">
                        <RequestBookForm />
                    </div>
                </Container>
            </section>

            {/* Enrollment CTA (secondary band) */}
            <section className="section-secondary py-16 border-t-[3px] border-[var(--line)]">
                <Container>
                    <CallToAction />
                </Container>
            </section>
        </div>
    );
};

export default Home;