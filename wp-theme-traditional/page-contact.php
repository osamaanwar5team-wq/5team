<?php
/**
 * Template Name: Contact
 */

get_header(); ?>

        <!-- Header -->
        <section class="py-20 bg-black text-center border-b border-white/5">
            <div class="container mx-auto px-6">
                <h1 class="text-5xl md:text-7xl font-display font-black tracking-tight mb-6 animate-fade-in">
                    Let's <span class="text-primary">Connect.</span>
                </h1>
                <p class="text-xl text-white/60 font-light max-w-2xl mx-auto">
                    Have a project in mind? Request a quote or drop by our facility in Dubai.
                </p>
            </div>
        </section>

        <section class="py-24">
            <div class="container mx-auto px-6 md:px-12">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    
                    <!-- Contact Info -->
                    <div>
                        <div class="mb-12">
                            <h2 class="text-3xl font-display font-bold mb-6">Contact Information</h2>
                            <p class="text-white/60 font-light leading-relaxed">
                                We operate from a fully equipped fabrication facility in Ras Al Khor, perfectly positioned to serve all of Dubai and the wider UAE.
                            </p>
                        </div>

                        <div class="space-y-8 mb-12">
                            <div class="flex items-start gap-6 glass-card p-6 rounded-lg">
                                <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                    <i data-lucide="map-pin" class="w-6 h-6 text-primary"></i>
                                </div>
                                <div>
                                    <h4 class="text-white font-display font-bold mb-2">Our Facility</h4>
                                    <p class="text-white/60 text-sm leading-relaxed">Warehouse 7<br />Ras Al Khor Industrial Area 2<br />Dubai UAE</p>
                                </div>
                            </div>

                            <div class="flex items-start gap-6 glass-card p-6 rounded-lg">
                                <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                    <i data-lucide="phone" class="w-6 h-6 text-primary"></i>
                                </div>
                                <div>
                                    <h4 class="text-white font-display font-bold mb-2">Call Us</h4>
                                    <p class="text-white/60 text-sm flex flex-col gap-1">
                                        <span>+971 4 346 9241</span>
                                        <span>+971 54 709 8142</span>
                                    </p>
                                </div>
                            </div>

                            <div class="flex items-start gap-6 glass-card p-6 rounded-lg">
                                <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                    <i data-lucide="mail" class="w-6 h-6 text-primary"></i>
                                </div>
                                <div>
                                    <h4 class="text-white font-display font-bold mb-2">Email</h4>
                                    <a href="mailto:info@5team.me" class="text-white/60 text-sm hover:text-primary transition-colors">info@5team.me</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Form -->
                    <div class="glass-card p-8 md:p-12 rounded-lg border border-white/10 relative overflow-hidden">
                        <div class="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                        <h3 class="text-2xl font-display font-bold mb-8 relative z-10">Request a Quote</h3>
                        
                        <form class="space-y-6 relative z-10">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div class="space-y-2">
                                    <label class="text-xs font-bold text-white/50 uppercase tracking-wider">Name</label>
                                    <input type="text" placeholder="John Doe" class="w-full bg-black/50 border border-white/10 text-white rounded-md h-12 px-3 focus:border-primary focus:outline-none" />
                                </div>
                                <div class="space-y-2">
                                    <label class="text-xs font-bold text-white/50 uppercase tracking-wider">Email</label>
                                    <input type="email" placeholder="john@company.com" class="w-full bg-black/50 border border-white/10 text-white rounded-md h-12 px-3 focus:border-primary focus:outline-none" />
                                </div>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div class="space-y-2">
                                    <label class="text-xs font-bold text-white/50 uppercase tracking-wider">Phone Number</label>
                                    <input type="tel" placeholder="+971 50 000 0000" class="w-full bg-black/50 border border-white/10 text-white rounded-md h-12 px-3 focus:border-primary focus:outline-none" />
                                </div>
                                <div class="space-y-2">
                                    <label class="text-xs font-bold text-white/50 uppercase tracking-wider">Company Name</label>
                                    <input type="text" placeholder="Your Company LLC" class="w-full bg-black/50 border border-white/10 text-white rounded-md h-12 px-3 focus:border-primary focus:outline-none" />
                                </div>
                            </div>

                            <div class="space-y-2">
                                <label class="text-xs font-bold text-white/50 uppercase tracking-wider">Project Details</label>
                                <textarea placeholder="Tell us about what you want to build..." class="w-full bg-black/50 border border-white/10 text-white rounded-md min-h-[150px] p-3 focus:border-primary focus:outline-none resize-none"></textarea>
                            </div>

                            <button type="submit" class="w-full bg-primary text-black hover:bg-white font-bold h-14 transition-colors text-lg">
                                SEND MESSAGE
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>

        <!-- Image / Map placeholder area -->
        <section class="h-[400px] w-full relative">
            <img src="<?php echo get_template_directory_uri(); ?>/assets/images/contact-office.png" alt="5 Team Warehouse Exterior" class="w-full h-full object-cover grayscale opacity-50" />
            <div class="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
               <a href="https://maps.google.com/?q=Warehouse+7+Ras+Al+Khor+Industrial+Area+2+Dubai+UAE" target="_blank" rel="noopener noreferrer" class="pointer-events-auto bg-black/50 backdrop-blur-sm border border-white/20 text-white hover:bg-primary hover:text-black hover:border-primary font-bold px-8 py-3 transition-colors rounded-sm">
                   VIEW ON GOOGLE MAPS
               </a>
            </div>
        </section>

<?php get_footer(); ?>
