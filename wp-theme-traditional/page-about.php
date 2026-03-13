<?php
/**
 * Template Name: About
 */

get_header(); ?>

        <!-- Header -->
        <section class="py-20 relative overflow-hidden border-b border-white/5">
            <div class="container mx-auto px-6 md:px-12 relative z-10">
                <div class="max-w-3xl">
                    <span class="text-primary text-sm font-bold tracking-widest uppercase mb-4 block opacity-0 animate-fade-in-up">Our Story</span>
                    <h1 class="text-5xl md:text-7xl font-black font-display tracking-tight mb-6 opacity-0 animate-fade-in-up" style="animation-delay: 100ms;">
                        Precision in <span class="text-primary">Every Detail.</span>
                    </h1>
                    <p class="text-xl text-white/60 font-light leading-relaxed opacity-0 animate-fade-in-up" style="animation-delay: 200ms;">
                        Since our inception, 5 Team has been redefining the standards of event production and fabrication in Dubai. We blend creativity with engineering precision.
                    </p>
                </div>
            </div>
        </section>

        <!-- Intro & Image -->
        <section class="py-24">
            <div class="container mx-auto px-6 md:px-12">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div class="relative group">
                        <div class="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-sm transition-transform group-hover:translate-x-6 group-hover:translate-y-6 duration-500"></div>
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/about-team.png" alt="Our Team" class="relative z-10 w-full h-auto object-cover rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700" />
                    </div>
                    
                    <div class="space-y-8">
                        <h2 class="text-3xl md:text-5xl font-display font-bold tracking-tight">
                            Architects of <br />Unforgettable Spaces
                        </h2>
                        <div class="space-y-6 text-white/60 leading-relaxed font-light text-lg">
                            <p>
                                At 5 Team, we believe that environments speak louder than words. Whether it's a massive exhibition stand that draws thousands or a bespoke retail pop-up designed to capture attention, our team handles it all under one roof.
                            </p>
                            <p>
                                Operating out of our state-of-the-art facility in Ras Al Khor, our multidisciplinary team of designers, engineers, carpenters, and technicians collaborate to bring the most ambitious visions to life.
                            </p>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-6 pt-4">
                            <div class="glass-card p-6 rounded-lg border border-white/5">
                                <h4 class="text-primary font-display font-bold text-xl mb-2">Our Mission</h4>
                                <p class="text-white/50 text-sm">To deliver uncompromising quality and innovative fabrication solutions that elevate brands.</p>
                            </div>
                            <div class="glass-card p-6 rounded-lg border border-white/5">
                                <h4 class="text-primary font-display font-bold text-xl mb-2">Our Vision</h4>
                                <p class="text-white/50 text-sm">To be the Middle East's most trusted partner for premium spatial experiences.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Workflow Process -->
        <section class="py-24 bg-black border-y border-white/5">
            <div class="container mx-auto px-6 md:px-12">
                <div class="text-center mb-16">
                    <span class="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Our Process</span>
                    <h2 class="text-4xl md:text-5xl font-display font-bold tracking-tight">How We Build</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <!-- Steps -->
                    <div class="relative p-8 glass-card rounded-xl group hover:border-primary/50 transition-colors">
                        <span class="text-6xl font-display font-black text-white/5 group-hover:text-primary/20 transition-colors absolute top-4 right-4">01</span>
                        <h3 class="text-xl font-display font-bold mb-4 relative z-10">Concept & Design</h3>
                        <p class="text-white/50 text-sm relative z-10 leading-relaxed">Collaborating to understand your vision and creating detailed 3D renderings.</p>
                    </div>
                    <div class="relative p-8 glass-card rounded-xl group hover:border-primary/50 transition-colors">
                        <span class="text-6xl font-display font-black text-white/5 group-hover:text-primary/20 transition-colors absolute top-4 right-4">02</span>
                        <h3 class="text-xl font-display font-bold mb-4 relative z-10">Engineering</h3>
                        <p class="text-white/50 text-sm relative z-10 leading-relaxed">Translating designs into precise technical blueprints ready for production.</p>
                    </div>
                    <div class="relative p-8 glass-card rounded-xl group hover:border-primary/50 transition-colors">
                        <span class="text-6xl font-display font-black text-white/5 group-hover:text-primary/20 transition-colors absolute top-4 right-4">03</span>
                        <h3 class="text-xl font-display font-bold mb-4 relative z-10">Fabrication</h3>
                        <p class="text-white/50 text-sm relative z-10 leading-relaxed">Building components using premium materials in our specialized workshops.</p>
                    </div>
                    <div class="relative p-8 glass-card rounded-xl group hover:border-primary/50 transition-colors">
                        <span class="text-6xl font-display font-black text-white/5 group-hover:text-primary/20 transition-colors absolute top-4 right-4">04</span>
                        <h3 class="text-xl font-display font-bold mb-4 relative z-10">Installation</h3>
                        <p class="text-white/50 text-sm relative z-10 leading-relaxed">Flawless on-site assembly and execution by our expert technical team.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="py-24 text-center">
            <div class="container mx-auto px-6">
                <h2 class="text-3xl md:text-5xl font-display font-bold mb-8">Ready to work with our team?</h2>
                <a href="<?php echo esc_url( site_url( '/contact' ) ); ?>" class="inline-flex bg-primary text-black hover:bg-white font-bold h-14 px-8 items-center justify-center transition-colors">
                    START A CONVERSATION
                </a>
            </div>
        </section>

<?php get_footer(); ?>
