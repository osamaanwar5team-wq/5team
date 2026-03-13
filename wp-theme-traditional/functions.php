<?php
/**
 * 5 Team Traditional Theme Functions
 */

function five_team_traditional_setup() {
    // Add default posts and comments RSS feed links to head.
    add_theme_support( 'automatic-feed-links' );

    // Let WordPress manage the document title.
    add_theme_support( 'title-tag' );

    // Enable support for Post Thumbnails on posts and pages.
    add_theme_support( 'post-thumbnails' );

    // Register navigation menus.
    register_nav_menus( array(
        'primary' => esc_html__( 'Primary Menu', 'fiveteam' ),
    ) );
}
add_action( 'after_setup_theme', 'five_team_traditional_setup' );

/**
 * Enqueue scripts and styles.
 */
function five_team_traditional_scripts() {
    // Enqueue main stylesheet (which contains custom CSS)
    wp_enqueue_style( 'five-team-style', get_stylesheet_uri() );

    // Enqueue Lucide Icons via CDN
    wp_enqueue_script( 'lucide-icons', 'https://unpkg.com/lucide@latest', array(), null, false );

    // Enqueue custom script for navbar and lucide init
    wp_enqueue_script( 'five-team-script', get_template_directory_uri() . '/js/script.js', array(), '1.0.0', true );
}
add_action( 'wp_enqueue_scripts', 'five_team_traditional_scripts' );
