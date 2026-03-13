<?php
/**
 * The template for displaying the front page.
 */

get_header(); ?>

        <!-- Hero Section -->
        <section class="relative h-screen flex items-center pt-20 overflow-hidden">
            <div class="absolute inset-0 z-0">
                <img src="<?php echo get_template_directory_uri(); ?>/assets/images/hero-bg.png" alt="Hero background" class="w-full h-full object-cover animate-zoom-in" />
                <div class="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20"></div>
                <div class="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
            </div>

            <div class="container mx-auto px-6 md:px-12 relative z-10">
                <div class="max-w-4xl">
                    <div class="inline-flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm mb-8 opacity-0 animate-fade-in-up" style="animation-delay: 100ms;">
                        <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                        <span class="text-xs font-medium tracking-widest text-white/80 uppercase">Dubai's Premier Fabrication Hub</span>
                    </div>
                    
                    <h1 class="text-5xl md:text-7xl lg:text-8xl font-black font-display text-white leading-[1.1] tracking-tighter mb-6 opacity-0 animate-fade-in-up" style="animation-delay: 200ms;">
                        WHERE <span class="font-black text-left text-[#ffcc00]">EVERY DETAIL</span><br/> MATTERS
                    </h1>
                    
                    <p class="text-xl md:text-2xl text-white/60 font-light mb-10 max-w-2xl leading-relaxed opacity-0 animate-fade-in-up" style="animation-delay: 300ms;">
                        And perfection is our standard. We deliver high-quality fabrication, event production, and exhibition solutions that elevate your brand.
                    </p>
                    
                    <div class="flex flex-wrap items-center gap-6 opacity-0 animate-fade-in-up" style="animation-delay: 500ms;">
                        <a href="<?php echo esc_url( site_url( '/projects' ) ); ?>" class="bg-primary text-black hover:bg-white font-bold h-14 px-8 flex items-center justify-center text-base transition-colors duration-300">
                            VIEW PORTFOLIO
                        </a>
                        <a href="<?php echo esc_url( site_url( '/contact' ) ); ?>" class="border-2 border-white/20 text-white hover:bg-white/5 hover:border-white h-14 px-8 flex items-center justify-center text-base transition-all duration-300">
                            CONTACT US
                        </a>
                    </div>
                </div>
            </div>

            <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
                <span class="text-[10px] tracking-[0.3em] uppercase rotate-90 mb-6 font-display">Scroll</span>
                <div class="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent"></div>
            </div>
        </section>

        <!-- About Preview -->
        <section class="py-24 bg-background relative">
            <div class="container mx-auto px-6 md:px-12">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 class="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">
                            Crafting <span class="text-primary">Experiences</span><br/> Beyond Expectations
                        </h2>
                        <p class="text-white/60 leading-relaxed mb-8 text-lg font-light">
                            5 Team is a premium fabrication and event production company serving clients across Dubai and the UAE. We specialize in transforming bold concepts into breathtaking realities, offering full-service solutions from initial design through meticulous fabrication to flawless installation.
                        </p>
                        <a href="<?php echo esc_url( site_url( '/about' ) ); ?>" class="text-primary font-bold text-lg inline-flex items-center group hover:opacity-80 transition-opacity">
                            LEARN MORE ABOUT US
                            <i data-lucide="arrow-right" class="ml-2 w-5 h-5 transition-transform group-hover:translate-x-2"></i>
                        </a>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-4">
                        <div class="glass-card p-8 rounded-2xl flex flex-col gap-4">
                            <span class="text-5xl font-black font-display text-white">10+</span>
                            <span class="text-sm text-white/50 uppercase tracking-widest font-medium">Years Experience</span>
                        </div>
                        <div class="glass-card p-8 rounded-2xl flex flex-col gap-4 mt-8">
                            <span class="text-5xl font-black font-display text-primary">500+</span>
                            <span class="text-sm text-white/50 uppercase tracking-widest font-medium">Projects Delivered</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Services Grid -->
        <section class="py-24 bg-black border-y border-white/5 relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
            
            <div class="container mx-auto px-6 md:px-12">
                <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <span class="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Our Expertise</span>
                        <h2 class="text-4xl md:text-5xl font-display font-bold tracking-tight">Comprehensive<br/>Fabrication Solutions</h2>
                    </div>
                    <a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="border border-white/10 hover:bg-white/5 text-white px-6 py-3 shrink-0 transition-colors">
                        VIEW ALL SERVICES
                    </a>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <!-- Service 1 -->
                    <a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="group relative overflow-hidden cursor-pointer aspect-[4/3] block h-full w-full">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/service-exhibition.png" alt="Exhibition" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                            <div class="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center mb-4 transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 delay-75">
                                <i data-lucide="layout" class="w-6 h-6"></i>
                            </div>
                            <h3 class="text-2xl font-display font-bold mb-2 text-white">Exhibition</h3>
                            <p class="text-white/70 text-sm leading-relaxed mb-4">Custom stands that command attention</p>
                            <div class="w-8 h-[1px] bg-white/20 group-hover:w-full group-hover:bg-primary transition-all duration-500 delay-150"></div>
                        </div>
                    </a>
                    <!-- Service 2 -->
                    <a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="group relative overflow-hidden cursor-pointer aspect-[4/3] block h-full w-full">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/service-events.png" alt="Events" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                            <div class="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center mb-4 transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 delay-75">
                                <i data-lucide="settings" class="w-6 h-6"></i>
                            </div>
                            <h3 class="text-2xl font-display font-bold mb-2 text-white">Events</h3>
                            <p class="text-white/70 text-sm leading-relaxed mb-4">End-to-end production solutions</p>
                            <div class="w-8 h-[1px] bg-white/20 group-hover:w-full group-hover:bg-primary transition-all duration-500 delay-150"></div>
                        </div>
                    </a>
                    <!-- Service 3 -->
                    <a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="group relative overflow-hidden cursor-pointer aspect-[4/3] block h-full w-full">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/service-retail.png" alt="Retail Displays" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                            <div class="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center mb-4 transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 delay-75">
                                <i data-lucide="home" class="w-6 h-6"></i>
                            </div>
                            <h3 class="text-2xl font-display font-bold mb-2 text-white">Retail Displays</h3>
                            <p class="text-white/70 text-sm leading-relaxed mb-4">Engaging pop-ups & kiosks</p>
                            <div class="w-8 h-[1px] bg-white/20 group-hover:w-full group-hover:bg-primary transition-all duration-500 delay-150"></div>
                        </div>
                    </a>
                </div>
            </div>
        </section>

        <!-- Featured Projects -->
        <section class="py-24 bg-background">
            <div class="container mx-auto px-6 md:px-12">
                <div class="text-center mb-20">
                    <span class="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Featured Works</span>
                    <h2 class="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6">Our Latest Projects</h2>
                    <p class="text-white/50 max-w-2xl mx-auto">Trusted by major brands to deliver exceptional spaces and experiences.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <!-- Project 1 -->
                    <a href="<?php echo esc_url( site_url( '/projects' ) ); ?>" class="group relative overflow-hidden cursor-pointer aspect-[4/5] block h-full w-full">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-1.png" alt="Project 1" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                            <span class="text-primary text-xs font-bold tracking-widest uppercase mb-2">Events</span>
                            <h3 class="text-2xl font-display font-bold text-white mb-1">VIP Corporate Event</h3>
                            <p class="text-white/70 text-sm font-medium">Client: DAMAC</p>
                        </div>
                    </a>
                    <!-- Project 2 -->
                    <a href="<?php echo esc_url( site_url( '/projects' ) ); ?>" class="group relative overflow-hidden cursor-pointer aspect-[4/5] block h-full w-full">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-2.png" alt="Project 2" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                            <span class="text-primary text-xs font-bold tracking-widest uppercase mb-2">Retail</span>
                            <h3 class="text-2xl font-display font-bold text-white mb-1">Luxury Pop-up</h3>
                            <p class="text-white/70 text-sm font-medium">Client: Sephora</p>
                        </div>
                    </a>
                    <!-- Project 3 -->
                    <a href="<?php echo esc_url( site_url( '/projects' ) ); ?>" class="group relative overflow-hidden cursor-pointer aspect-[4/5] block h-full w-full">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-3.png" alt="Project 3" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                            <span class="text-primary text-xs font-bold tracking-widest uppercase mb-2">AV Solutions</span>
                            <h3 class="text-2xl font-display font-bold text-white mb-1">Tech Expo Stage</h3>
                            <p class="text-white/70 text-sm font-medium">Client: Etisalat</p>
                        </div>
                    </a>
                </div>
                
                <div class="mt-16 text-center">
                    <a href="<?php echo esc_url( site_url( '/projects' ) ); ?>" class="inline-flex bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-black font-bold h-14 px-10 items-center justify-center transition-all duration-300">
                        EXPLORE FULL PORTFOLIO
                    </a>
                </div>
            </div>
        </section>

        <!-- Clients Marquee -->
        <section class="py-24 bg-black border-t border-white/5 overflow-hidden">
            <div class="container mx-auto px-6 md:px-12 text-center mb-16">
                <span class="text-white/40 text-sm font-bold tracking-widest uppercase">Trusted By Industry Leaders</span>
            </div>
            
            <div class="relative w-full flex overflow-hidden">
                <div class="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
                <div class="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
                
                <div class="animate-marquee flex items-center shrink-0">
                    <!-- Client list group 1 -->
                    <div class="flex items-center gap-16 md:gap-32 px-8 md:px-16 shrink-0">
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-1.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 1" /></div>
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-2.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 2" /></div>
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-3.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 3" /></div>
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-4.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 4" /></div>
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-5.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 5" /></div>
                    </div>
                    <!-- Repeated group for endless loop -->
                    <div class="flex items-center gap-16 md:gap-32 px-8 md:px-16 shrink-0">
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-1.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 1" /></div>
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-2.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 2" /></div>
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-3.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 3" /></div>
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-4.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 4" /></div>
                         <div class="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/client-5.png" class="h-full w-auto object-contain brightness-0 invert" alt="Client 5" /></div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-32 relative overflow-hidden">
            <div class="absolute inset-0 bg-primary z-0">
                <img src="<?php echo get_template_directory_uri(); ?>/assets/images/hero-bg.png" alt="Background" class="w-full h-full object-cover mix-blend-overlay opacity-30" />
            </div>
            
            <div class="container mx-auto px-6 md:px-12 relative z-10 text-center">
                <h2 class="text-4xl md:text-6xl font-black font-display text-black tracking-tight mb-8">
                    READY TO BUILD<br/>SOMETHING EXTRAORDINARY?
                </h2>
                <p class="text-black/80 font-medium text-xl max-w-2xl mx-auto mb-10">
                    Let's collaborate to bring your vision to life with precision and style.
                </p>
                <a href="<?php echo esc_url( site_url( '/contact' ) ); ?>" class="inline-flex bg-black text-white hover:bg-black/80 font-bold h-16 px-12 items-center justify-center text-lg transition-colors">
                    START YOUR PROJECT
                </a>
            </div>
        </section>

<?php get_footer(); ?>
