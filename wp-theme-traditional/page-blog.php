<?php
/**
 * Template Name: Blog
 */

get_header(); ?>

        <!-- Header -->
        <section class="py-20 text-center border-b border-white/5 bg-black">
            <div class="container mx-auto px-6">
                <span class="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Insights</span>
                <h1 class="text-5xl md:text-7xl font-black font-display tracking-tight mb-6">
                    Industry <span class="text-primary">Blog.</span>
                </h1>
                <p class="text-xl text-white/60 font-light max-w-2xl mx-auto">
                    Thoughts, trends, and technical insights from our team of fabrication experts.
                </p>
            </div>
        </section>

        <!-- Posts Grid -->
        <section class="py-24">
            <div class="container mx-auto px-6 md:px-12">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <!-- Post 1 -->
                    <a href="<?php echo esc_url( site_url( '/blog' ) ); ?>" class="block">
                        <div class="glass-card rounded-sm overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors h-full flex flex-col">
                            <div class="aspect-video overflow-hidden">
                                <img src="<?php echo get_template_directory_uri(); ?>/assets/images/project-1.png" alt="Blog Image" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <div class="p-8 flex-grow flex flex-col">
                                <span class="text-primary text-xs font-bold font-display tracking-widest uppercase mb-4 block">Exhibition Design</span>
                                <h3 class="text-2xl font-bold font-display text-white mb-4 group-hover:text-primary transition-colors leading-tight">The Future of Sustainable Exhibition Stands</h3>
                                <p class="text-white/60 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                                    Exploring eco-friendly materials and modular designs that reduce waste without compromising on premium aesthetics.
                                </p>
                                <div class="flex items-center justify-between text-xs text-white/40 pt-6 border-t border-white/10 mt-auto">
                                    <div class="flex items-center gap-2"><i data-lucide="calendar" class="w-3 h-3"></i> Oct 12, 2025</div>
                                    <div class="flex items-center gap-2"><i data-lucide="user" class="w-3 h-3"></i> Design Team</div>
                                </div>
                            </div>
                        </div>
                    </a>

                    <!-- Post 2 -->
                    <a href="<?php echo esc_url( site_url( '/blog' ) ); ?>" class="block">
                        <div class="glass-card rounded-sm overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors h-full flex flex-col">
                            <div class="aspect-video overflow-hidden">
                                <img src="<?php echo get_template_directory_uri(); ?>/assets/images/about-team.png" alt="Blog Image" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <div class="p-8 flex-grow flex flex-col">
                                <span class="text-primary text-xs font-bold font-display tracking-widest uppercase mb-4 block">Event Production</span>
                                <h3 class="text-2xl font-bold font-display text-white mb-4 group-hover:text-primary transition-colors leading-tight">Mastering AV Integration in Corporate Events</h3>
                                <p class="text-white/60 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                                    How to seamlessly blend lighting, sound, and visual displays to create truly immersive audience experiences.
                                </p>
                                <div class="flex items-center justify-between text-xs text-white/40 pt-6 border-t border-white/10 mt-auto">
                                    <div class="flex items-center gap-2"><i data-lucide="calendar" class="w-3 h-3"></i> Sep 28, 2025</div>
                                    <div class="flex items-center gap-2"><i data-lucide="user" class="w-3 h-3"></i> Tech Dept</div>
                                </div>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>

<?php get_footer(); ?>
