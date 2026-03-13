    </main>

    <footer class="bg-black pt-24 pb-12 border-t border-white/10 mt-auto">
        <div class="container mx-auto px-6 md:px-12">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
                <!-- Brand -->
                <div class="space-y-6">
                    <div class="flex flex-col items-start"><img src="<?php echo get_template_directory_uri(); ?>/assets/images/logo.jpg" alt="5 Team" class="h-10 object-contain" /></div>
                    <p class="text-white/50 text-sm leading-relaxed max-w-xs">Premium fabrication, event production, and exhibition solutions in Dubai. Where every detail matters, and perfection is our standard.</p>
                    <div class="flex items-center gap-4">
                        <a href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-primary transition-colors"><i data-lucide="instagram" class="w-4 h-4"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-primary transition-colors"><i data-lucide="linkedin" class="w-4 h-4"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-primary transition-colors"><i data-lucide="facebook" class="w-4 h-4"></i></a>
                    </div>
                </div>

                <!-- Quick Links -->
                <div>
                    <h4 class="text-white font-display font-bold text-lg mb-6 tracking-tight">Quick Links</h4>
                    <ul class="space-y-4">
                        <li><a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="text-white/50 hover:text-primary transition-colors text-sm font-medium block">Home</a></li>
                        <li><a href="<?php echo esc_url( site_url( '/about' ) ); ?>" class="text-white/50 hover:text-primary transition-colors text-sm font-medium block">About Us</a></li>
                        <li><a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="text-white/50 hover:text-primary transition-colors text-sm font-medium block">Services</a></li>
                        <li><a href="<?php echo esc_url( site_url( '/projects' ) ); ?>" class="text-white/50 hover:text-primary transition-colors text-sm font-medium block">Portfolio</a></li>
                        <li><a href="<?php echo esc_url( site_url( '/contact' ) ); ?>" class="text-white/50 hover:text-primary transition-colors text-sm font-medium block">Contact</a></li>
                    </ul>
                </div>

                <!-- Services -->
                <div>
                    <h4 class="text-white font-display font-bold text-lg mb-6 tracking-tight">Core Services</h4>
                    <ul class="space-y-4">
                        <li><a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="text-white/50 hover:text-primary transition-colors text-sm font-medium block">Exhibition Stands</a></li>
                        <li><a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="text-white/50 hover:text-primary transition-colors text-sm font-medium block">Event Production</a></li>
                        <li><a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="text-white/50 hover:text-primary transition-colors text-sm font-medium block">Retail Displays</a></li>
                        <li><a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="text-white/50 hover:text-primary transition-colors text-sm font-medium block">AV Solutions</a></li>
                    </ul>
                </div>

                <!-- Contact -->
                <div>
                    <h4 class="text-white font-display font-bold text-lg mb-6 tracking-tight">Get in Touch</h4>
                    <ul class="space-y-6">
                        <li class="flex items-start gap-4">
                            <i data-lucide="map-pin" class="w-5 h-5 text-primary shrink-0 mt-1"></i>
                            <span class="text-white/50 text-sm leading-relaxed">Warehouse 7<br />Ras Al Khor Industrial Area 2<br />Dubai UAE</span>
                        </li>
                        <li class="flex items-center gap-4">
                            <i data-lucide="phone" class="w-5 h-5 text-primary shrink-0"></i>
                            <div class="flex flex-col">
                                <span class="text-white/50 text-sm hover:text-white transition-colors">+971 4 346 9241</span>
                                <span class="text-white/50 text-sm hover:text-white transition-colors">+971 54 709 8142</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                <p class="text-white/30 text-xs font-medium">© <?php echo date("Y"); ?> 5 Team. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <!-- WhatsApp Floating Button -->
    <a href="https://wa.me/971547098142" target="_blank" class="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#25D366]/20 hover:scale-110 transition-transform duration-300 z-50">
        <i data-lucide="message-circle" class="w-7 h-7"></i>
    </a>

    <?php wp_footer(); ?>
</body>
</html>
