<?php
/**
 * Template Name: Projects
 */

get_header(); ?>

        <!-- Header -->
        <section class="py-20 text-center">
            <div class="container mx-auto px-6">
                <h1 class="text-5xl md:text-7xl font-display font-black tracking-tight mb-6 animate-fade-in-up">
                    Our <span class="text-primary">Work.</span>
                </h1>
                <p class="text-xl text-white/60 font-light max-w-2xl mx-auto animate-fade-in-up" style="animation-delay: 100ms;">
                    A curated selection of our finest fabrications and event productions.
                </p>
            </div>
        </section>

        <!-- Filters (Static UI for demo) -->
        <section class="pb-12">
            <div class="container mx-auto px-6 flex flex-wrap justify-center gap-4">
                <button class="px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 bg-primary text-black">All</button>
                <button class="px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 bg-white/5 text-white/70 hover:bg-white/10">Exhibition</button>
                <button class="px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 bg-white/5 text-white/70 hover:bg-white/10">Events</button>
                <button class="px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 bg-white/5 text-white/70 hover:bg-white/10">Retail</button>
                <button class="px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 bg-white/5 text-white/70 hover:bg-white/10">Fabrication</button>
            </div>
        </section>

        <!-- Grid -->
        <section class="pb-32">
            <div class="container mx-auto px-6 md:px-12">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <!-- Item 1 -->
                    <div class="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] bg-white/5 animate-zoom-in block">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-1.png" alt="VIP Corporate Event" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                            <span class="text-primary font-display text-xs font-bold tracking-widest uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Events</span>
                            <h3 class="text-2xl font-display font-bold text-white mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">VIP Corporate Event</h3>
                            <p class="text-white/70 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">Client: DAMAC</p>
                        </div>
                    </div>
                    <!-- Item 2 -->
                    <div class="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] bg-white/5 animate-zoom-in block" style="animation-delay: 100ms;">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-2.png" alt="Luxury Pop-up" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                            <span class="text-primary font-display text-xs font-bold tracking-widest uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Retail</span>
                            <h3 class="text-2xl font-display font-bold text-white mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Luxury Pop-up</h3>
                            <p class="text-white/70 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">Client: Sephora</p>
                        </div>
                    </div>
                    <!-- Item 3 -->
                    <div class="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] bg-white/5 animate-zoom-in block" style="animation-delay: 200ms;">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-3.png" alt="Tech Expo Stage" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                            <span class="text-primary font-display text-xs font-bold tracking-widest uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Exhibition</span>
                            <h3 class="text-2xl font-display font-bold text-white mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Tech Expo Stage</h3>
                            <p class="text-white/70 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">Client: Etisalat</p>
                        </div>
                    </div>
                     <!-- Item 4 -->
                     <div class="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] bg-white/5 animate-zoom-in block" style="animation-delay: 300ms;">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-1.png" alt="Gala Dinner Setup" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                            <span class="text-primary font-display text-xs font-bold tracking-widest uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Events</span>
                            <h3 class="text-2xl font-display font-bold text-white mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Gala Dinner Setup</h3>
                            <p class="text-white/70 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">Client: Emirates NBD</p>
                        </div>
                    </div>
                     <!-- Item 5 -->
                     <div class="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] bg-white/5 animate-zoom-in block" style="animation-delay: 400ms;">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-2.png" alt="Product Launch Booth" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                            <span class="text-primary font-display text-xs font-bold tracking-widest uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Retail</span>
                            <h3 class="text-2xl font-display font-bold text-white mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Product Launch Booth</h3>
                            <p class="text-white/70 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">Client: Nakheel</p>
                        </div>
                    </div>
                     <!-- Item 6 -->
                     <div class="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] bg-white/5 animate-zoom-in block" style="animation-delay: 500ms;">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-3.png" alt="Immersive Light Tunnel" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                            <span class="text-primary font-display text-xs font-bold tracking-widest uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Fabrication</span>
                            <h3 class="text-2xl font-display font-bold text-white mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Immersive Light Tunnel</h3>
                            <p class="text-white/70 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">Client: Dubai Tourism</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

<?php get_footer(); ?>
