<?php
/**
 * Template Name: Careers
 */

get_header(); ?>

        <!-- Header -->
        <section class="py-20 text-center border-b border-white/5 bg-black">
            <div class="container mx-auto px-6">
                <span class="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Join 5 Team</span>
                <h1 class="text-5xl md:text-7xl font-display font-black tracking-tight mb-6">
                    Build Your <span class="text-primary">Career.</span>
                </h1>
                <p class="text-xl text-white/60 font-light max-w-2xl mx-auto">
                    We are always looking for passionate designers, engineers, and craftsmen to join our growing team in Dubai.
                </p>
            </div>
        </section>

        <!-- Perks/Culture -->
        <section class="py-24 border-b border-white/5">
            <div class="container mx-auto px-6 md:px-12">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="glass-card p-8 text-center rounded-sm">
                        <h3 class="text-xl font-display font-bold mb-4">Innovation First</h3>
                        <p class="text-white/60 text-sm">Work with the latest fabrication technologies and premium materials on challenging, high-profile projects.</p>
                    </div>
                    <div class="glass-card p-8 text-center rounded-sm">
                        <h3 class="text-xl font-display font-bold mb-4">Growth & Learning</h3>
                        <p class="text-white/60 text-sm">Continuous training and opportunities to expand your skill set in a multidisciplinary environment.</p>
                    </div>
                    <div class="glass-card p-8 text-center rounded-sm">
                        <h3 class="text-xl font-display font-bold mb-4">Dynamic Culture</h3>
                        <p class="text-white/60 text-sm">Join a diverse, collaborative team where creativity and engineering precision go hand in hand.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Job Listings -->
        <section class="py-24">
            <div class="container mx-auto px-6 md:px-12 max-w-5xl">
                <h2 class="text-3xl md:text-4xl font-display font-bold mb-12">Open Positions</h2>
                
                <div class="flex flex-col gap-4">
                    <!-- Job 1 -->
                    <div class="glass-card p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:border-primary/50 transition-colors cursor-pointer rounded-sm">
                        <div class="flex items-start gap-6">
                            <div class="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                                <i data-lucide="briefcase" class="w-5 h-5 text-primary group-hover:text-black transition-colors"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors">Senior 3D Designer</h3>
                                <div class="flex flex-wrap gap-4 text-sm text-white/50">
                                    <span>Design Studio</span>
                                    <span class="w-1 h-1 bg-white/20 rounded-full my-auto"></span>
                                    <span>Full-Time</span>
                                    <span class="w-1 h-1 bg-white/20 rounded-full my-auto"></span>
                                    <span>Dubai, UAE</span>
                                </div>
                            </div>
                        </div>
                        <a href="<?php echo esc_url( site_url( '/careers' ) ); ?>" class="inline-flex items-center text-white shrink-0 group-hover:bg-primary group-hover:text-black font-bold px-4 py-2 transition-colors">
                            Apply Now <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
                        </a>
                    </div>

                    <!-- Job 2 -->
                    <div class="glass-card p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:border-primary/50 transition-colors cursor-pointer rounded-sm">
                        <div class="flex items-start gap-6">
                            <div class="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                                <i data-lucide="briefcase" class="w-5 h-5 text-primary group-hover:text-black transition-colors"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors">Project Manager (Exhibitions)</h3>
                                <div class="flex flex-wrap gap-4 text-sm text-white/50">
                                    <span>Operations</span>
                                    <span class="w-1 h-1 bg-white/20 rounded-full my-auto"></span>
                                    <span>Full-Time</span>
                                    <span class="w-1 h-1 bg-white/20 rounded-full my-auto"></span>
                                    <span>Dubai, UAE</span>
                                </div>
                            </div>
                        </div>
                        <a href="<?php echo esc_url( site_url( '/careers' ) ); ?>" class="inline-flex items-center text-white shrink-0 group-hover:bg-primary group-hover:text-black font-bold px-4 py-2 transition-colors">
                            Apply Now <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
                        </a>
                    </div>
                </div>
                
                <div class="mt-16 glass-card p-8 text-center rounded-sm border-dashed border-white/20">
                    <h3 class="text-2xl font-display font-bold mb-4">Don't see a fit?</h3>
                    <p class="text-white/60 mb-6">Send your portfolio and resume directly to us, and we'll keep you in mind for future openings.</p>
                    <a href="mailto:info@5team.me" class="inline-flex border border-white/20 text-white hover:bg-white/5 px-6 py-3 transition-colors">
                        Email info@5team.me
                    </a>
                </div>
            </div>
        </section>

<?php get_footer(); ?>
