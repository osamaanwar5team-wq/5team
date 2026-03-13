<?php
/**
 * Template Name: Case Studies
 */

get_header(); ?>

        <section class="py-20 border-b border-white/5">
            <div class="container mx-auto px-6 md:px-12 text-center">
                <span class="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Deep Dives</span>
                <h1 class="text-5xl md:text-7xl font-display font-black tracking-tight mb-6">
                    Case <span class="text-primary">Studies.</span>
                </h1>
                <p class="text-xl text-white/60 font-light max-w-2xl mx-auto">
                    Explore the technical challenges and creative solutions behind our most complex projects.
                </p>
            </div>
        </section>

        <section class="py-24">
            <div class="container mx-auto px-6 md:px-12">
                <a href="<?php echo esc_url( site_url( '/case-studies' ) ); ?>" class="block">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/10 rounded-sm overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors">
                        <div class="aspect-square lg:aspect-auto relative overflow-hidden">
                            <img src="<?php echo get_template_directory_uri(); ?>/assets/images/case-study-1.png" alt="Case Study Featured" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div class="p-12 md:p-16 flex flex-col justify-center bg-black">
                            <div class="mb-6 flex items-center gap-4">
                                <span class="px-3 py-1 bg-white/10 text-white text-xs font-bold rounded-full">Exhibition Design</span>
                                <span class="text-white/40 text-sm">2025</span>
                            </div>
                            <h2 class="text-3xl md:text-5xl font-display font-bold mb-6 group-hover:text-primary transition-colors">
                                The Immersive Tech Pavilion
                            </h2>
                            <p class="text-white/60 leading-relaxed mb-8 font-light text-lg">
                                How we engineered a fully modular, dual-level exhibition stand featuring seamlessly integrated curved LED screens and custom wood joinery for a major global tech brand.
                            </p>
                            
                            <div class="grid grid-cols-2 gap-6 mb-10 border-t border-white/10 pt-8">
                                <div>
                                    <span class="block text-white/40 text-xs uppercase tracking-wider mb-1">Client</span>
                                    <span class="font-bold text-white">Global Tech Inc.</span>
                                </div>
                                <div>
                                    <span class="block text-white/40 text-xs uppercase tracking-wider mb-1">Timeline</span>
                                    <span class="font-bold text-white">4 Weeks</span>
                                </div>
                            </div>

                            <div class="inline-flex items-center text-primary font-bold text-sm tracking-widest uppercase hover:text-white transition-colors cursor-pointer">
                                Read Full Study <i data-lucide="arrow-right" class="ml-2 w-4 h-4"></i>
                            </div>
                        </div>
                    </div>
                </a>
            </div>
        </section>
        
        <div class="pb-32 text-center text-white/50">
            <p>More case studies coming soon.</p>
        </div>

<?php get_footer(); ?>
