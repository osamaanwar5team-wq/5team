<!DOCTYPE html>
<html <?php language_attributes(); ?> class="dark">
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
    <title><?php wp_title('|', true, 'right'); ?><?php bloginfo('name'); ?></title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS CDN Configured for PHP -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        background: "hsl(0 0% 0%)",
                        foreground: "hsl(0 0% 98%)",
                        card: "hsl(0 0% 3%)",
                        "card-foreground": "hsl(0 0% 98%)",
                        primary: "hsl(46 100% 50%)",
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Outfit', 'sans-serif'],
                    },
                    animation: {
                        'fade-in-up': 'fadeInUp 0.7s ease-out forwards',
                        'zoom-in': 'zoomIn 1s ease-out forwards',
                    },
                    keyframes: {
                        fadeInUp: {
                            '0%': { opacity: '0', transform: 'translateY(20px)' },
                            '100%': { opacity: '1', transform: 'translateY(0)' },
                        },
                        zoomIn: {
                            '0%': { opacity: '0', transform: 'scale(1.05)' },
                            '100%': { opacity: '1', transform: 'scale(1)' },
                        }
                    }
                }
            }
        }
    </script>
    
    <?php wp_head(); ?>
</head>
<body <?php body_class('font-sans antialiased bg-background text-foreground selection:bg-primary selection:text-black'); ?>>
    
    <header id="navbar" class="fixed top-0 w-full z-50 transition-all duration-300 bg-transparent py-6">
        <div class="container mx-auto px-6 md:px-12 flex items-center justify-between">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="flex items-center cursor-pointer">
                <img src="<?php echo get_template_directory_uri(); ?>/assets/images/logo.jpg" alt="<?php bloginfo('name'); ?>" class="h-8 md:h-10 object-contain" />
            </a>

            <nav class="hidden lg:flex items-center gap-6 xl:gap-8">
                <?php
                    wp_nav_menu( array(
                        'theme_location' => 'primary',
                        'container' => false,
                        'menu_class' => 'flex items-center gap-6 xl:gap-8',
                        'fallback_cb' => false,
                        'items_wrap' => '%3$s', // Removes standard ul/li wrapper if custom walker is used, or just wraps li natively
                    ) );
                ?>
                <!-- Fallback Static Nav if no menu is set -->
                <?php if (!has_nav_menu('primary')) : ?>
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="text-sm font-medium transition-colors text-white/70 hover:text-primary">Home</a>
                    <a href="<?php echo esc_url( site_url( '/about' ) ); ?>" class="text-sm font-medium transition-colors text-white/70 hover:text-primary">About</a>
                    <a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="text-sm font-medium transition-colors text-white/70 hover:text-primary">Services</a>
                    <a href="<?php echo esc_url( site_url( '/projects' ) ); ?>" class="text-sm font-medium transition-colors text-white/70 hover:text-primary">Projects</a>
                    <a href="<?php echo esc_url( site_url( '/contact' ) ); ?>" class="text-sm font-medium transition-colors text-white/70 hover:text-primary">Contact</a>
                <?php endif; ?>
            </nav>

            <div class="flex items-center gap-4">
                <div class="hidden xl:flex items-center gap-2 mr-2 text-white/70">
                    <i data-lucide="phone" class="w-4 h-4 text-primary"></i>
                    <span class="text-sm font-medium">+971 4 346 9241</span>
                </div>
                <a href="<?php echo esc_url( site_url( '/contact' ) ); ?>" class="hidden md:inline-flex bg-primary text-black hover:bg-primary/90 font-bold px-6 py-2 text-sm justify-center items-center transition-colors">
                    REQUEST A QUOTE
                </a>
                <button id="mobile-menu-btn" class="lg:hidden text-white"><i data-lucide="menu"></i></button>
            </div>
        </div>

        <div id="mobile-menu" class="hidden absolute top-full left-0 w-full bg-background border-b border-white/5 py-4 px-6 flex-col gap-4 shadow-2xl">
              <!-- Fallback Mobile Nav -->
              <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="text-lg font-medium transition-colors text-white/70 hover:text-primary block py-2 border-b border-white/5">Home</a>
              <a href="<?php echo esc_url( site_url( '/about' ) ); ?>" class="text-lg font-medium transition-colors text-white/70 hover:text-primary block py-2 border-b border-white/5">About</a>
              <a href="<?php echo esc_url( site_url( '/services' ) ); ?>" class="text-lg font-medium transition-colors text-white/70 hover:text-primary block py-2 border-b border-white/5">Services</a>
              <a href="<?php echo esc_url( site_url( '/projects' ) ); ?>" class="text-lg font-medium transition-colors text-white/70 hover:text-primary block py-2 border-b border-white/5">Projects</a>
              <a href="<?php echo esc_url( site_url( '/contact' ) ); ?>" class="text-lg font-medium transition-colors text-white/70 hover:text-primary block py-2 border-b border-white/5">Contact</a>
        </div>
    </header>

    <main class="flex-grow pt-24 min-h-screen">
