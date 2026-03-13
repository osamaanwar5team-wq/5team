<?php
/**
 * Template Name: Services
 */

get_header(); ?>

        <!-- Header -->
        <section class="py-20 relative overflow-hidden bg-black border-b border-white/5">
            <div class="container mx-auto px-6 md:px-12 relative z-10 text-center">
                <span class="text-primary text-sm font-bold tracking-widest uppercase mb-4 block opacity-0 animate-fade-in-up">Capabilities</span>
                <h1 class="text-5xl md:text-7xl font-display font-black tracking-tight mb-6 opacity-0 animate-fade-in-up" style="animation-delay: 100ms;">
                    Comprehensive <br/><span class="text-primary">Fabrication Solutions.</span>
                </h1>
                <p class="text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up" style="animation-delay: 200ms;">
                    From concept to execution, our integrated facility allows us to control quality and timelines across every aspect of your project.
                </p>
            </div>
        </section>

        <!-- Services List -->
        <section class="py-24">
            <div class="container mx-auto px-6 md:px-12">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <!-- Service 1 -->
                    <div class="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] block h-full w-full">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/service-exhibition.png" alt="Exhibition Stands" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <div class="flex items-start gap-4 mb-4">
                                <div class="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center shrink-0 transform scale-90 group-hover:scale-100 transition-all duration-300">
                                    <i data-lucide="layout-template" class="w-6 h-6"></i>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-display font-bold mb-2 text-white">Exhibition Stands</h3>
                                    <p class="text-white/70 text-sm leading-relaxed mb-4 max-w-sm">Custom designed and fabricated stands that maximize brand visibility at major trade shows.</p>
                                </div>
                            </div>
                            <div class="flex flex-wrap gap-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                                <span class="text-xs font-medium px-3 py-1 bg-white/10 rounded-full text-white/80 border border-white/5">Custom Design</span>
                                <span class="text-xs font-medium px-3 py-1 bg-white/10 rounded-full text-white/80 border border-white/5">Modular</span>
                            </div>
                        </div>
                    </div>

                    <!-- Service 2 -->
                    <div class="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] block h-full w-full">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/service-events.png" alt="Event Production" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <div class="flex items-start gap-4 mb-4">
                                <div class="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center shrink-0 transform scale-90 group-hover:scale-100 transition-all duration-300">
                                    <i data-lucide="box" class="w-6 h-6"></i>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-display font-bold mb-2 text-white">Event Production</h3>
                                    <p class="text-white/70 text-sm leading-relaxed mb-4 max-w-sm">Comprehensive staging, seating, and thematic environments for corporate and VIP events.</p>
                                </div>
                            </div>
                            <div class="flex flex-wrap gap-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                                <span class="text-xs font-medium px-3 py-1 bg-white/10 rounded-full text-white/80 border border-white/5">Staging</span>
                                <span class="text-xs font-medium px-3 py-1 bg-white/10 rounded-full text-white/80 border border-white/5">Theming</span>
                            </div>
                        </div>
                    </div>

                    <!-- Service 3 -->
                    <div class="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] block h-full w-full">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/service-retail.png" alt="Retail Fitouts" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <div class="flex items-start gap-4 mb-4">
                                <div class="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center shrink-0 transform scale-90 group-hover:scale-100 transition-all duration-300">
                                    <i data-lucide="home" class="w-6 h-6"></i>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-display font-bold mb-2 text-white">Retail Fitouts</h3>
                                    <p class="text-white/70 text-sm leading-relaxed mb-4 max-w-sm">Engaging bespoke pop-ups, kiosks, and shop-in-shop displays.</p>
                                </div>
                            </div>
                            <div class="flex flex-wrap gap-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                                <span class="text-xs font-medium px-3 py-1 bg-white/10 rounded-full text-white/80 border border-white/5">Joinery</span>
                                <span class="text-xs font-medium px-3 py-1 bg-white/10 rounded-full text-white/80 border border-white/5">Millwork</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="py-24 bg-primary text-black text-center">
            <div class="container mx-auto px-6">
                <h2 class="text-3xl md:text-5xl font-display font-black mb-6 tracking-tight">Need a custom solution?</h2>
                <p class="text-black/80 font-medium mb-10 max-w-xl mx-auto">
                    Our specialized team can fabricate almost anything. Let us know what you're looking to build.
                </p>
                <a href="<?php echo esc_url( site_url( '/contact' ) ); ?>" class="inline-flex bg-black text-white hover:bg-black/80 font-bold h-14 px-8 items-center justify-center">
                    REQUEST A QUOTE
                </a>
            </div>
        </section>

<?php get_footer(); ?>
