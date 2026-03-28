const servicesMenu = document.querySelectorAll(".service");
const serviceDetail = document.querySelector('.serviceDetails');
function removeActive(){
    servicesMenu.forEach(button => {
        button.classList.remove("active");
    })
}

servicesMenu.forEach(service => {
    service.addEventListener("click", () => {
        removeActive();
        service.classList.add("active");
        if(service.classList.contains("branding")){
            serviceDetail.innerHTML = `<div class="container serviceDetail__container">
            <div class="serviceDetail__left">
                <h2>Branding</h2>
                <p>We build powerful brands that command attention, inspire trust, and drive growth. At Conexia, we go beyond visuals to create strategic brand identities that position your business for long-term success.</p>
                </p>
                <div class="serviceDetail__images">
                    <div>
                    <img src="../assets/services__img/branding2.jpg" alt="">
                    </div>
                    <div>
                    <img src="../assets/services__img/branding3.jpg" alt="">
                    </div>
                </div>
                <h4>Brand Strategy & Identity</h4>
                    <p>We define how your brand looks, sounds, and connects with your audience to ensure consistency and impact across all touchpoints.</p>

                    <article>
                        <h5>Brand Identity Design</h5>
                        <p>From logos to color systems and typography, we create visually compelling identities that make your brand instantly recognizable and memorable.</p>
                    </article>

                    <article>
                        <h5>Brand Positioning</h5>
                        <p>We help you stand out in a crowded market by clearly defining your unique value, voice, and target audience.</p>
                    </article>
           
                    <h4>Brand Communication & Growth</h4>
                    <p>We ensure your brand communicates effectively and consistently, building trust and driving engagement.</p>
                
                    <article>
                        <h5>Content & Messaging</h5>
                        <p>We craft compelling brand messages that resonate with your audience and influence their decisions.</p>
                    </article>
                
                    <article>
                        <h5>Brand Management</h5>
                        <p>We guide you on maintaining a strong and consistent brand presence across digital and offline platforms.</p>
                    </article>
                    <a href="../contact/contact.html" class="btn primary">Start Your Branding Project</a>
            </div>
            
           
            <div class="serviceDetail__right">
            <article>
            <h4>Brand Identity</h4>
            <div>
                <h2>Custom Packages</h2>
                <p>Tailored branding solutions for startups and growing businesses looking to establish a strong market presence.</p>
            </div>
            <div>
                <h2>Premium Designs</h2>
                <p>High-quality, modern, and professional brand assets designed to elevate your business image.</p>
            </div>
        </article>
            <article>
                <h4>Brand Strategy</h4>
                <div>
                    <h2>Growth-Focused Approach</h2>
                    <p>We align your brand with your business goals to ensure every decision drives visibility and revenue.</p>
                </div>
                <div>
                    <h2>Market Positioning</h2>
                    <p>We position your brand to attract the right audience and compete effectively in your industry.</p>
                </div>
                <p><small><strong>Delivery timelines depend on project scope and requirements.</strong></small></p>
          </article>
            </div>
        </div>`;
        }else if (service.classList.contains("consulting")){
            service.classList.add("active");
            serviceDetail.innerHTML = `
            <div class="container serviceDetail__container">
            <div class="serviceDetail__left">
                <h2>Consulting</h2>
                <p>We provide expert consulting solutions that help businesses improve performance, increase revenue, and build efficient systems. At Conexia, we focus on practical strategies that deliver real, measurable results.</p>
                
                <div class="serviceDetail__images">
                    <div>
                        <img src="../assets/services__img/consulting2.jpg" alt="">
                    </div>
                    <div>
                        <img src="../assets/services__img/consulting1.jpg" alt="">
                    </div>
                </div>
        
                <h4>Corporate Consultation & Trainings </h4>
                <p>We equip teams with the skills, mindset, and systems needed to perform at higher levels and achieve business goals consistently.</p>

                <article>
                    <h5>Business Consultation</h5>
                    <p>A focused one-on-one consultation designed to assess your business, identify key growth opportunities, and provide clear, actionable strategies. We help you understand exactly what your business needs to scale, increase revenue, and achieve its most ambitious goals.</p>
                </article>
        
                <article>
                    <h5>Office Productivity Trainings</h5>
                    <p>Boost efficiency, accountability, and output within your organization through structured training designed to improve daily operations and staff performance.</p>
                </article>
        
                <article>
                    <h5>Sales & Marketing Trainings</h5>
                    <p>Empower your team with proven sales techniques and marketing strategies that increase conversions, customer retention, and revenue growth.</p>
                </article>
               
                <h4>Seminars & Public Speaking</h4>
                <p>We deliver impactful sessions that educate, inspire, and drive action for individuals, teams, and organizations.</p>
        
                <article>
                    <h5>Seminars</h5>
                    <p>Engaging and value-driven seminars tailored to your audience, focusing on business growth, sales mastery, and personal development.</p>
                </article>
        
                <article>
                    <h5>Public Speaking</h5>
                    <p>Professional speaking engagements designed to influence, motivate, and provide actionable insights that create lasting impact.</p>
                </article>
        
                <a href="../contact/contact.html" class="btn primary">Book a Consultation</a>
            </div>
            
            
        
            
           
            <div class="serviceDetail__right">
            <article>
            <h4>Office Productivity Trainings</h4>
            <div>
                <h2>#250,000</h2>
                <p>Ideal for organizations looking to improve staff productivity through a focused one-day intensive training.</p>
            </div>
            <div>
                <h2>#1,000,000</h2>
                <p>Best suited for companies seeking weekly training sessions throughout the month to achieve consistent and measurable performance growth.</p>
            </div>
        </article>
        
        <article>
            <h4>Business Consultation</h4>
            <div>
                <h2>#100,000</h2>
                <p>A focused one-on-one session to analyze your business, identify challenges, and provide actionable strategies for growth.</p>
            </div>
            <div>
                <h2>#500,000</h2>
                <p>Comprehensive consulting package with ongoing support, strategy development, and execution guidance for sustainable business success.</p>
            </div>
            <p>Consultation sessions can be scheduled physically or virtually based on your preference.</p>
        </article>
        
        <article>
            <h4>Business Growth & Strategy</h4>
            <div>
                <h2>Custom Pricing</h2>
                <p>Tailored solutions designed to help businesses scale operations, improve systems, and increase profitability.</p>
            </div>
            <div>
                <h2>Long-Term Advisory</h2>
                <p>Ongoing strategic support for companies looking to build structure, improve decision-making, and achieve sustainable growth.</p>
            </div>
            <p>Programs are customized based on your business size, goals, and industry.</p>
        </article>
            </div>
        </div>
            `;
        }else if(service.classList.contains("marketing")){
            service.classList.add("active");
            serviceDetail.innerHTML = `
            <div class="container serviceDetail__container">
            <div class="serviceDetail__left">
                <h2>Marketing</h2>
                <p>We design and execute powerful marketing strategies that attract the right audience, increase brand visibility, and drive consistent revenue growth. At Conexia, we focus on results—turning attention into customers and customers into loyal clients.</p>
                <div class="serviceDetail__images">
                    <div>
                        <img src="../assets/services__img/marketing1.jpg" alt="">
                    </div>
                    <div>
                    <img src="../assets/services__img/marketing2.jpg" alt="">
                    </div>
                </div>
                <h4>Digital Marketing Solutions</h4>
        <p>We leverage modern digital channels to position your business in front of the right people at the right time.</p>

        <article>
            <h5>Social Media Marketing</h5>
            <p>We create and manage engaging content that builds your brand presence, attracts followers, and converts them into paying customers.</p>
        </article>

        <article>
        <h5>Advertising Campaigns</h5>
        <p>From Facebook and Instagram ads to targeted online campaigns, we help you reach high-quality leads and maximize your return on investment.</p>
             </article>
   
             <h4>Physical Marketing & Sales Deployment</h4>
             <p>We take marketing beyond the digital space by deploying highly trained sales professionals to represent your brand, engage prospects directly, and drive real-world conversions.</p>
             
             <article>
                 <h5>Sales Team Deployment</h5>
                 <p>Our experienced trained sales professionals are strategically deployed to promote your products and services, generate leads, and close deals through direct engagement.</p>
             </article>
             
             <article>
                 <h5>On-Ground Marketing Campaigns</h5>
                 <p>We execute targeted physical campaigns including activations, field marketing, and strategic outreach to increase brand visibility and customer acquisition.</p>
             </article>
             
                <a href="../contact/contact.html" class="btn primary">Start Your Marketing Campaign</a>
                </div>
            
            
           
                <div class="serviceDetail__right">
                <article>
                    <h4>Digital Marketing Packages</h4>
                    <div>
                        <h2>#250,000</h2>
                        <p>Perfect for businesses looking to establish a strong online presence with targeted campaigns and consistent engagement.</p>
                    </div>
                    <div>
                        <h2>#1,000,000</h2>
                        <p>Comprehensive monthly marketing solution with advanced strategies, content creation, and performance optimization for maximum growth.</p>
                    </div>
                </article>
            
                <article>
                    <h4>Advertising & Growth Campaigns</h4>
                    <div>
                        <h2>Custom Budget</h2>
                        <p>Flexible ad spend tailored to your business goals, ensuring you reach the right audience and generate high-quality leads.</p>
                    </div>
                    <div>
                        <h2>Performance-Based Strategy</h2>
                        <p>We focus on measurable results—driving traffic, increasing conversions, and maximizing return on investment.</p>
                    </div>
                    <p>Campaign timelines and deliverables are structured based on your business objectives.</p>
                </article>
            </div>
        </div>
            `;
        }
        else if(service.classList.contains("real__estate")){
            service.classList.add("active");
            serviceDetail.innerHTML = `
            
            <div class="container serviceDetail__container">
            <div class="serviceDetail__left">
                <h2>Real Estate</h2>
                <p>We provide trusted real estate solutions designed to help you secure, grow, and maximize your investments. Whether you're buying land, developing property, or seeking rental opportunities, Conexia connects you to verified deals with long-term value.</p>
                <div class="serviceDetail__images">
                    <div>
                        <img src="../assets/services__img/landbank1.jpg" alt="">
                    </div>
                    <div>
                        <img src="../assets/services__img/realestate1.jpg" alt="">
                    </div>
                </div>
                <h4>Includes all Landed Properties</h4>
                <p>We offer access to strategically located lands with verified documentation, ideal for both immediate development and long-term investment.</p>    
            <article>
                <h5>Buy and Build</h5>
                <p>Secure land in prime locations and develop residential or commercial properties with confidence. We guide you through acquisition, documentation, and development planning.</p></p>
            </article>
            <article>
                <h5>Land Banking</h5>
                <p>Invest in fast-developing areas and hold your land for appreciation. This is a smart, low-risk way to build wealth over time as property values increase.</p>
            </article>
           
             
            <h4>Includes Apartment and Home Rentals</h4>
            <p>We connect you to quality living spaces that match your lifestyle and budget, with flexible options for both short and long-term stays.</p>

            <article>
                <h5>Short-Lets</h5>
                <p>Enjoy fully serviced apartments for short stays, business trips, or temporary relocation, with comfort and convenience guaranteed.</p>
            </article>

            <article>
                <h5>Apartment Rentals</h5>
                <p>Find secure and affordable rental apartments in prime locations, with options tailored to individuals, families, and professionals.</p>
            </article>
            <a href="../contact/contact.html" class="btn primary">Book for inspection</a>
            </div>
            
           
            <div class="serviceDetail__right">
                <article>
                    <h4>Buy And Build</h4>
                    <div>
                        <h2>#1,000,000 - #10,000,000,000</h2>
                        <p>Perfect for individuals and businesses looking to acquire land and develop properties for residential or commercial use.</p>
                    </div>
                    <div>
                        <h2>Flexible Locations Nationwide</h2>
                        <p>We offer options across developing and high-demand areas to suit your budget and long-term goals.</p>
                    </div>
                    <!-- <div>
                        <h2>#15,000,000 - #10,000,000,000</h2>
                        <p>For those who are looking to buy and develope the land for residency or business purposes</p>
                    </div> -->
                </article>
                <article>
                    <h4>Land Banking</h4>
                    <div>
                        <h2>#650,000 - #10,000,000</h2>
                        <p>Ideal for investors looking to buy land at lower prices and benefit from future appreciation.</p>
                    </div>
                    <div>
                        <h2>High Growth Potential</h2>
                        <p>Carefully selected locations with strong development prospects to maximize your return on investment.</p>
                    </div>
                    <br>
                    <p><small><strong>NB: All documentation is processed and delivered within two weeks after payment.</strong></small></p>
                </article>
            </div>
        </div>
            
            `;
        }
    })
})